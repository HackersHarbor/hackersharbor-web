"use client";

import {

  useCallback,

  useEffect,

  useRef,

  useState,

} from "react";

import { WrecksHeader } from "./WrecksHeader";

import { WrecksSidebar } from "./WrecksSidebar";

import { WrecksOverview } from "./WrecksOverview";

import { ReportList } from "./ReportList";

import { ReportDetails } from "./ReportDetails";

import { ReportComposer } from "./ReportComposer";

import { ReleasesWorkspace } from "./ReleasesWorkspace";

import { useWrecksReports } from "../hooks/useWrecksReports";

import { WrecksReportService } from "../services/WrecksReportService";

import styles from "../styles/wrecks.module.css";

import type {

  CreateWrecksReportInput,

  WrecksDashboardStats,

  WrecksReportFilters,

  WrecksReportWithStats,

} from "../types/wrecks.types";

export type WrecksSection =

  | "overview"

  | "all-reports"

  | "my-reports"

  | "releases";

interface ReleasesPermissionResponse {

  success: boolean;

  canManage?: boolean;

  error?: string;

}

const INITIAL_STATS: WrecksDashboardStats = {

  totalReports: 0,

  openReports: 0,

  inProgressReports: 0,

  resolvedReports: 0,

};

const INITIAL_FILTERS: WrecksReportFilters = {

  status: "All",

  category: "All",

  severity: "All",

  search: "",

  sortBy: "newest",

};

export function WrecksStudio() {

  const [activeSection, setActiveSection] =

    useState<WrecksSection>("my-reports");

  const [isAdmin, setIsAdmin] = useState(false);

  const [permissionsLoaded, setPermissionsLoaded] = useState(false);

  const [selectedReportId, setSelectedReportId] =

    useState<string | null>(null);

  // Keep the selected report independent of the filtered report list.

  const [selectedReport, setSelectedReport] =

    useState<WrecksReportWithStats | null>(null);

  const [composerOpen, setComposerOpen] = useState(false);

  const [filters, setFilters] =

    useState<WrecksReportFilters>(INITIAL_FILTERS);

  const [stats, setStats] =

    useState<WrecksDashboardStats>(INITIAL_STATS);

  const [statsLoading, setStatsLoading] = useState(true);

  const [statsError, setStatsError] = useState<string | null>(null);

  // Prevent older dashboard requests from overwriting newer results.

  const statsRequestId = useRef(0);

  // Prevent older report-detail requests from overwriting newer selections.

  const reportLookupRequestId = useRef(0);

  // Determine whether the current user can manage Wrecks.

  useEffect(() => {

    const controller = new AbortController();

    const loadPermissions = async () => {

      try {

        const response = await fetch("/api/releases", {

          method: "GET",

          credentials: "same-origin",

          cache: "no-store",

          signal: controller.signal,

        });

        const result =

          (await response.json()) as ReleasesPermissionResponse;

        if (!response.ok || !result.success) {

          throw new Error(

            result.error || "Unable to load workspace permissions."

          );

        }

        const canManage = result.canManage === true;

        setIsAdmin(canManage);

        // Privileged users land on the Overview.

        // Regular users remain in My Reports.

        setActiveSection(

          canManage ? "overview" : "my-reports"

        );

      } catch (error) {

        if (controller.signal.aborted) {

          return;

        }

        // Safely fall back to the regular-user workspace.

        setIsAdmin(false);

        setActiveSection("my-reports");

      } finally {

        if (!controller.signal.aborted) {

          setPermissionsLoaded(true);

        }

      }

    };

    void loadPermissions();

    return () => {

      controller.abort();

    };

  }, []);

  const mineOnly = activeSection === "my-reports";

  const {

    reports,

    loading,

    refreshing,

    submitting,

    error,

    refresh,

    createReport,

  } = useWrecksReports({

    filters,

    mineOnly,

    enabled: true,

  });

  const loadStats = useCallback(async () => {

    const currentRequest = ++statsRequestId.current;

    setStatsLoading(true);

    setStatsError(null);

    try {

      const result =

        await WrecksReportService.getDashboardStats();

      // Ignore results from requests that are no longer current.

      if (currentRequest !== statsRequestId.current) {

        return;

      }

      setStats(result);

    } catch (err) {

      // Ignore errors from outdated requests as well.

      if (currentRequest !== statsRequestId.current) {

        return;

      }

      setStatsError(

        err instanceof Error

          ? err.message

          : "Unable to load Wrecks statistics."

      );

    } finally {

      // Only the latest request may control the loading state.

      if (currentRequest === statsRequestId.current) {

        setStatsLoading(false);

      }

    }

  }, []);

  useEffect(() => {

    if (!permissionsLoaded || !isAdmin || activeSection !== "overview") {

      return;

    }

    void loadStats();

    // Invalidate a pending request when leaving Overview or unmounting.

    return () => {

      statsRequestId.current += 1;

    };

  }, [activeSection, isAdmin, permissionsLoaded, loadStats]);

  // Keep selected report details synchronized with refreshed data.

  // If filtering removes the selected report from the list, retrieve it

  // independently instead of closing the details panel.

  useEffect(() => {

    if (!selectedReportId) {

      setSelectedReport(null);

      return;

    }

    const matchingReport = reports.find(

      (report) => report.id === selectedReportId

    );

    if (matchingReport) {

      setSelectedReport(matchingReport);

      return;

    }

    const currentRequest = ++reportLookupRequestId.current;

    const loadSelectedReport = async () => {

      try {

        const report =

          await WrecksReportService.getReportById(

            selectedReportId

          );

        if (currentRequest !== reportLookupRequestId.current) {

          return;

        }

        if (report) {

          setSelectedReport(report);

        } else {

          setSelectedReport(null);

          setSelectedReportId(null);

        }

      } catch {

        // Keep the last successfully loaded report visible if a

        // background lookup fails.

      }

    };

    void loadSelectedReport();

    return () => {

      reportLookupRequestId.current += 1;

    };

  }, [selectedReportId, reports]);

  const handleSectionChange = useCallback(

    (section: WrecksSection) => {

      // Do not allow regular users into privileged workspace sections.

      if (

        !isAdmin &&

        (section === "overview" || section === "all-reports")

      ) {

        return;

      }

      // Invalidate any pending detail lookup.

      reportLookupRequestId.current += 1;

      setActiveSection(section);

      setSelectedReportId(null);

      setSelectedReport(null);

      setFilters({ ...INITIAL_FILTERS });

    },

    [isAdmin]

  );

  const handleCreateReport = useCallback(

    async (input: CreateWrecksReportInput) => {

      const created = await createReport(input);

      setComposerOpen(false);

      setSelectedReportId(created.id);

      setSelectedReport(created);

      // Regular users return to their own reports.

      // Privileged users can inspect the complete report workspace.

      setActiveSection(

        isAdmin ? "all-reports" : "my-reports"

      );

      await loadStats();

    },

    [createReport, isAdmin, loadStats]

  );

  const handleReportSelect = useCallback(

    (report: WrecksReportWithStats) => {

      // Display the selected report immediately without waiting

      // for another request.

      reportLookupRequestId.current += 1;

      setSelectedReport(report);

      setSelectedReportId(report.id);

    },

    []

  );

  const handleCloseDetails = useCallback(() => {

    reportLookupRequestId.current += 1;

    setSelectedReportId(null);

    setSelectedReport(null);

  }, []);

  const handleRefresh = useCallback(async () => {

    if (activeSection === "overview" && isAdmin) {

      await Promise.all([

        loadStats(),

        refresh(),

      ]);

      return;

    }

    await refresh();

  }, [activeSection, isAdmin, loadStats, refresh]);

  const handleFilterChange = useCallback(

    (nextFilters: WrecksReportFilters) => {

      setFilters((current) => ({

        ...current,

        ...nextFilters,

      }));

    },

    []

  );

  const handleOpenComposer = useCallback(() => {

    setComposerOpen(true);

  }, []);

  const handleCloseComposer = useCallback(() => {

    if (!submitting) {

      setComposerOpen(false);

    }

  }, [submitting]);

  const pageTitle =

    activeSection === "overview"

      ? "Overview"

      : activeSection === "my-reports"

        ? "My reports"

        : activeSection === "releases"

          ? "Releases"

          : "All reports";

  const pageDescription =

    activeSection === "releases"

      ? "Explore product updates, improvements, and release history."

      : "Report problems, share feedback, and follow what is happening across HackersHarbor.";

  return (

    <main className={styles.studio}>

      <div

        className={styles.ambient}

        aria-hidden="true"

      />

      {permissionsLoaded && (
        <WrecksHeader
          activeSection={activeSection}
          onCreateReport={handleOpenComposer}
          onRefresh={handleRefresh}
          refreshing={refreshing || statsLoading}
        />
      )}

      <div className={styles.workspace}>

        {permissionsLoaded && (

          <WrecksSidebar

            activeSection={activeSection}

            onSectionChange={handleSectionChange}

            isAdmin={isAdmin}

          />

        )}

        <section className={styles.mainArea}>

          {!permissionsLoaded ? (

            <div className={styles.pageHeader}>

              <div className={styles.pageHeading}>

                <h1>Loading workspace</h1>

                <p>Checking your workspace permissions...</p>

              </div>

            </div>

          ) : (

            <>

              <div className={styles.pageHeader}>

                <div className={styles.pageHeading}>

                  <div className={styles.breadcrumb}>

                    <span>The Wrecks</span>

                    <span className={styles.breadcrumbSeparator}>

                      /

                    </span>

                    <span>{pageTitle}</span>

                  </div>

                  <h1>{pageTitle}</h1>

                  <p>{pageDescription}</p>

                </div>

              </div>

              {activeSection === "overview" && isAdmin && (

                <WrecksOverview

                  stats={stats}

                  loading={statsLoading}

                  error={statsError}

                  reports={reports}

                  onCreateReport={handleOpenComposer}

                  onSelectReport={handleReportSelect}

                  onViewAll={() =>

                    handleSectionChange("all-reports")

                  }

                />

              )}

              {activeSection === "releases" && (

                <ReleasesWorkspace />

              )}

              {(activeSection === "all-reports" ||

                activeSection === "my-reports") && (

                <div className={styles.reportsWorkspace}>

                  <ReportList

                    reports={reports}

                    loading={loading}

                    refreshing={refreshing}

                    error={error}

                    filters={filters}

                    selectedReportId={selectedReportId}

                    onFilterChange={handleFilterChange}

                    onSelectReport={handleReportSelect}

                    onCreateReport={handleOpenComposer}

                    onRefresh={refresh}

                  />

                  {selectedReport && (

                    <ReportDetails

                      report={selectedReport}

                      onClose={handleCloseDetails}

                      onReportUpdated={refresh}

                    />

                  )}

                </div>

              )}

            </>

          )}

        </section>

      </div>

      {composerOpen && (

        <ReportComposer

          submitting={submitting}

          onClose={handleCloseComposer}

          onSubmit={handleCreateReport}

        />

      )}

    </main>

  );

}

export default WrecksStudio;
