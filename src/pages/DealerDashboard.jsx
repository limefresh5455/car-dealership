import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { ArrowLeft, Trash2, Loader2, Edit, PauseCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useDealers } from "../hooks/useDealer";
import { ConfirmationDialog } from "../components/common/ConfirmationDialog";
import { DealerSkeleton } from "../components/common/skeleton/DealerSkeleton";
import { EditStoreDialog } from "../pages/EditDealer";
import { useErrorCount } from "../hooks/useErrorCounter";

export function DealerDashboard() {
  const { dealerId } = useParams();
  const navigate = useNavigate();
  const {
    selectedDealer,
    fetchDealerDetail,
    isLoading,
    deleteDealer,
    isDeleting,
    pauseDealer,
    isPausing,
  } = useDealers();
  const {
    conversationLogs,
    fetchConversationLogs,
    isLoadingLogs
  } = useErrorCount();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPauseConfirm, setShowPauseConfirm] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLimit, setPageLimit] = useState(10);
  const [desktopPosition, setDesktopPosition] = useState(50);
  const [mobilePosition, setMobilePosition] = useState(50);

  useEffect(() => {
    if (dealerId) {
      fetchDealerDetail(dealerId);
    }
  }, [dealerId]);

  useEffect(() => {
    if (selectedDealer) {
      setDesktopPosition(selectedDealer.desktopPos ?? 50);
      setMobilePosition(selectedDealer.mobilePos ?? 50);
    }
  }, [selectedDealer]);

  useEffect(() => {
    if (dealerId) {
      fetchConversationLogs(dealerId, currentPage, pageLimit);
    }
  }, [dealerId, currentPage, pageLimit]);

  const handleDeleteStore = async () => {
    const success = await deleteDealer(dealerId);
    if (success) {
      setShowDeleteConfirm(false);
      navigate("/dashboard");
    }
  };

  const handlePauseStore = async () => {
    await pauseDealer(dealerId, selectedDealer?.isActive);
  };

  const handleCopyScript = async () => {
    const embedScript = getEmbedScript();
    if (!embedScript) return;

    try {
      await navigator.clipboard.writeText(embedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const getEmbedScript = () => {
    if (!selectedDealer?.chatBotUrl) return null;
    return `<script type="text/javascript" src="${selectedDealer.chatBotUrl}" defer></script>`;
  };

  const handleEditSuccess = () => {
    fetchDealerDetail(dealerId);
  };

  const handleSavePositions = async () => {
    const success = await updateDealer(dealerId, {
      desktop_position_percent: desktopPosition,
      mobile_position_percent: mobilePosition,
    });

    if (success) {
      fetchDealerDetail(dealerId);
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= (conversationLogs?.total_pages || 1)) {
      setCurrentPage(newPage);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  if (isLoading && !selectedDealer) {
    return <DealerSkeleton />;
  }

  return (
    <div className="space-y-8">
      <div className="dealer-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="m-auto text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-2xl font-semibold">
              {selectedDealer?.name || "N/A"}
            </h1>
            {/* <p className="text-sm text-muted-foreground mt-1">
              Store ID: <span className="font-medium">{dealerId || 0}</span>
            </p> */}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            className="btn-outline"
            onClick={() => setShowEditDialog(true)}
          >
            <Edit className="h-4 w-4" />
            Edit Store Settings
          </Button>
          <Button
            variant={selectedDealer?.isActive ? "warning" : "orange"}
            className="flex items-center gap-2 min-w-[180px] justify-center"
            disabled={isPausing || isDeleting}
            onClick={() => setShowPauseConfirm(true)}
          >
            {isPausing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              selectedDealer?.isActive ? "Pause Store Access" : "Store Paused"
            )}
          </Button>
          <Button
            variant="destructive"
            className="gap-2"
            onClick={() => setShowDeleteConfirm(true)}
          >
            <Trash2 className="h-4 w-4" />
            Delete Store
          </Button>
        </div>
      </div>

      <div className="dealer-card space-y-8">
        <div>
          <h2 className="text-lg font-semibold mb-4">Store Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground">Brand(s)</p>
              <p className="font-medium mt-1">
                {selectedDealer?.brands?.length > 0
                  ? selectedDealer.brands.join(", ")
                  : "N/A"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Dealership Activation</p>
              <p
                className={`font-medium mt-1 ${selectedDealer?.isActive
                  ? "text-[hsl(var(--success))]"
                  : "text-destructive"
                  }`}
              >
                {selectedDealer?.isActive ? "Active" : "Inactive"}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Lead Email</p>
              <p className="font-medium mt-1">{selectedDealer?.email || "N/A"}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border" />

        <div>
          <h2 className="text-lg font-semibold mb-4">Chatbot Widget Embed Code</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Copy and paste this single script tag into your website to add a complete chatbot widget with full UI.
            Works on any platform: WordPress, Dealer.com, DealerOn, Dealer Inspire, Shopify, or any HTML site.
            No dependencies required on your website!
          </p>

          {selectedDealer?.chatBotUrl ? (
            <>
              <div className="bg-muted rounded-md p-4 text-sm font-mono overflow-x-auto border border-border">
                {getEmbedScript()}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button
                  className="btn-primary"
                  onClick={handleCopyScript}
                >
                  {copied ? "✓ Copied!" : "Copy Embed Script"}
                </Button>
              </div>
            </>
          ) : (
            <div className="bg-muted/50 rounded-md p-6 text-center border border-dashed border-border">
              <p className="text-muted-foreground">
                Chatbot URL not available. Please contact support.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="dealer-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            Conversation Logs
          </h2>
          {conversationLogs && (
            <p className="text-sm text-muted-foreground">
              Total: {conversationLogs.total_records} records
            </p>
          )}
        </div>

        {isLoadingLogs ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : conversationLogs?.data && conversationLogs.data.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border border-border rounded-md overflow-hidden">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      Input Query
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium">
                      Query Response
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {conversationLogs.data.map((log, index) => (
                    <tr
                      key={`${log.date}-${index}`}
                      className="border-t border-border hover:bg-accent/30 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm whitespace-nowrap">
                        {formatDate(log.date)}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {log.input_query || "no query"}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {log.query_response || "no response"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <p className="text-sm text-muted-foreground">
                  Page {conversationLogs.page} of {conversationLogs.total_pages}
                </p>
                <span className="text-sm text-muted-foreground">•</span>
                <p className="text-sm text-muted-foreground">
                  Showing {((conversationLogs.page - 1) * conversationLogs.limit) + 1} to {Math.min(conversationLogs.page * conversationLogs.limit, conversationLogs.total_records)} of {conversationLogs.total_records}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="gap-1"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>

                <div className="flex items-center gap-1">
                  {[...Array(conversationLogs.total_pages)].map((_, i) => {
                    const pageNum = i + 1;
                    if (
                      pageNum === 1 ||
                      pageNum === conversationLogs.total_pages ||
                      (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                    ) {
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(pageNum)}
                          className="min-w-[40px]"
                        >
                          {pageNum}
                        </Button>
                      );
                    } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                      return <span key={pageNum} className="px-2">...</span>;
                    }
                    return null;
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === conversationLogs.total_pages}
                  className="gap-1"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-muted/50 rounded-md p-8 text-center border border-dashed border-border">
            <p className="text-muted-foreground">
              No conversation logs available yet.
            </p>
          </div>
        )}
      </div>

      <EditStoreDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        dealerData={selectedDealer}
        onSuccess={handleEditSuccess}
      />

      <ConfirmationDialog
        open={showDeleteConfirm}
        title="Delete Store"
        description={
          <>
            This action is <strong>permanent</strong>.
            All data related to <strong>{selectedDealer?.name}</strong> will be deleted.
          </>
        }
        confirmText="Yes, Delete Store"
        confirmVariant="danger"
        icon={<Trash2 className="h-5 w-5 text-red-600" />}
        isLoading={isDeleting}
        onCancel={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteStore}
      />

      <ConfirmationDialog
        open={showPauseConfirm}
        title={selectedDealer?.isActive ? "Pause Store Access" : "Resume Store Access"}
        description={
          selectedDealer?.isActive ? (
            <>
              This will <strong>pause chatbot access</strong> for this store.
              Customers will not be able to interact until it is resumed.
            </>
          ) : (
            <>
              This will <strong>resume chatbot access</strong> for this store.
            </>
          )
        }
        confirmText={selectedDealer?.isActive ? "Yes, Pause Store" : "Resume Store"}
        confirmVariant={selectedDealer?.isActive ? "warning" : "orange"}
        icon={<PauseCircle className="h-5 w-5" />}
        isLoading={isPausing}
        onCancel={() => setShowPauseConfirm(false)}
        onConfirm={async () => {
          await handlePauseStore();
          setShowPauseConfirm(false);
        }}
      />
    </div>
  );
}