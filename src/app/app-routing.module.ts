import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { AutocompleteComponent } from './component/autocomplete/autocomplete.component';
// import { InputComponent } from './input/input.component';
import { HomeComponent } from './component/home/home.component';
import { CardComponent } from './component/card/card.component';
// import { SliderComponent } from './component/slider/slider.component';
// import { TableComponent } from './component/table/table.component';
import { FormdesignComponent } from './component/formdesign/formdesign.component';
// import { AssociateComponent } from './component/associate/associate.component';
import { RCDetailReportComponent } from './rcdetail-report/rcdetail-report.component';
import { ComplaintsComponent } from './component/complaints/complaints.component';
import { ApexChartComponent } from './component/apex-chart/apex-chart.component';
import { DispatchPendingComponent } from './component/dispatch-pending/dispatch-pending.component';
import { ReceiptPendingComponent } from './component/receipt-pending/receipt-pending.component';
import { InstallationPendingComponent } from './component/installation-pending/installation-pending.component';
import { DHSComponent } from './component/dhs/dhs.component';
import { DispatchPendingOneComponent } from './component/dispatch-pending-one/dispatch-pending-one.component';
import { LoginComponent } from './component/auth/login/login.component';
import { LogoutComponent } from './component/auth/logout/logout.component';
import { RouteGuardService } from './service/authentication/route-guard.service';
import { EmdComponent } from './component/emd/emd.component';
import { EmdPendingComponent } from './component/emd-pending/emd-pending.component';
import { EmdReleasedComponent } from './component/emd-released/emd-released.component';
import { EmdPendingTenderwiseComponent } from './component/emd-pending-tenderwise/emd-pending-tenderwise.component';
import { EmdDashboardComponent } from './component/emd-dashboard/emd-dashboard.component';
import { WhStockAbstractComponent } from './component/wh-stock-abstract/wh-stock-abstract.component';
import { WhStockDrugsComponent } from './component/wh-stock-drugs/wh-stock-drugs.component';
import { WhStockConsumablesComponent } from './component/wh-stock-consumables/wh-stock-consumables.component';
import { WhStockReagentComponent } from './component/wh-stock-reagent/wh-stock-reagent.component';
import { IndentPendingWHComponent } from './component/indent-pending-wh/indent-pending-wh.component';
import { CGMSCStockDetailsComponent } from './component/cgmscstock-details/cgmscstock-details.component';
import { CgmscstockDrugsComponent } from './component/cgmscstock-drugs/cgmscstock-drugs.component';
import { CgmscstockConsumablesComponent } from './component/cgmscstock-consumables/cgmscstock-consumables.component';
import { CgmscstockAyushComponent } from './component/cgmscstock-ayush/cgmscstock-ayush.component';
import { CgmscstockReagentComponent } from './component/cgmscstock-reagent/cgmscstock-reagent.component';
import { NearExpiryComponent } from './component/near-expiry/near-expiry.component';
import { IndentPendingWhDasComponent } from './component/indent-pending-wh-das/indent-pending-wh-das.component';
import { ReagentIndentPendingWhComponent } from './component/reagent-indent-pending-wh/reagent-indent-pending-wh.component';
import { ReagentIssueComponent } from './component/reagent-issue/reagent-issue.component';
import { QcPendingsComponent } from './component/qc-pendings/qc-pendings.component';
import { NocApprovalComponent } from './component/noc-approval/noc-approval.component';
import { CategorySelectionComponent } from './component/category-selection/category-selection.component';
import { IwhPendingComponent } from './component/iwh-pending/iwh-pending.component';
import { NOCComponent } from './component/noc/noc.component';
import { QCLabSendComponent } from './component/qc-lab-send/qc-lab-send.component';
// import { CollectorLoginComponent } from './component/collector-login/collector-login.component';
import { DistributionComponent } from './component/distribution/distribution.component';
import { QcDasboardLabComponent } from './component/qc-dasboard-lab/qc-dasboard-lab.component';
import { VehicleTrackingComponent } from './component/vehicle-tracking/vehicle-tracking.component';
import { InTransitIssuesComponent } from './component/warehouse/in-transit-issues/in-transit-issues.component';
import { EdlNonEdlIssuePercentSummary } from './Model/EdlNonEdlIssuePercentSummary';
import { EdlNonEdlIssuePercentSummaryComponent } from './component/DHS-Components/edl-non-edl-issue-percent-summary/edl-non-edl-issue-percent-summary.component';
import { IssuePerWisePerClickComponent } from './component/DHS-Components/issue-per-wise-per-click/issue-per-wise-per-click.component';
import { IssuedPerWiseComponent } from './component/DHS-Components/issued-per-wise/issued-per-wise.component';
import { DistrictWiseStockComponent } from './component/district-wise-stock/district-wise-stock.component';
import { DdlItemWiseInHandQty } from './Model/DdlItemWiseInHandQty';
import { DdlItemWiseInHandQtyComponent } from './component/ddl-item-wise-in-hand-qty/ddl-item-wise-in-hand-qty.component';
import { DistFACwiseStockPostionNewComponent } from './component/dist-facwise-stock-postion-new/dist-facwise-stock-postion-new.component';
import { SeasonDrugsComponent } from './component/season-drugs/season-drugs.component';
import { WarehouseInfoComponent } from './component/DHS-Components/warehouse-info/warehouse-info.component';
import { FacCoverageComponent } from './component/DHS-Components/fac-coverage/fac-coverage.component';
import { StockSummaryBalanceIndentComponent } from './component/DHS-Components/stock-summary-balance-indent/stock-summary-balance-indent.component';
import { TimeTakenBySupplierComponent } from './component/DHS-Components/time-taken-by-supplier/time-taken-by-supplier.component';
import { PaidTimeTakenComponent } from './component/DHS-Components/paid-time-taken/paid-time-taken.component';
import { QCTimeTakenYearwiseComponent } from './component/DHS-Components/qctime-taken-yearwise/qctime-taken-yearwise.component';
import { QCTimeTabComponent } from './component/DHS-Components/qctime-tab/qctime-tab.component';
import { StockoutSummaryComponent } from './component/DHS-Components/stockout-summary/stockout-summary.component';
import { CollectorLoginComponent } from './component/auth/collector-login/collector-login.component';
import { HODYearWiseIssuanceComponent } from './component/Collector-Components/hodyear-wise-issuance/hodyear-wise-issuance.component';
import { GrowthInProcurmentComponent } from './component/DHS-Components/growth-in-procurment/growth-in-procurment.component';
import { GrowthInProcurmentTabComponent } from './component/DHS-Components/growth-in-procurment-tab/growth-in-procurment-tab.component';
import { DirectorateAIDetailsComponent } from './component/DHS-Components/directorate-aidetails/directorate-aidetails.component';
import { DistributionTabComponent } from './component/DHS-Components/distribution-tab/distribution-tab.component';
import { DropAppWarehousePerformanceComponent } from './component/warehouse/drop-app-warehouse-performance/drop-app-warehouse-performance.component';
import { OtpComponent } from './component/auth/otp/otp.component';
import { CgmscSuppliesComponent } from './component/Collector-Components/cgmsc-supplies/cgmsc-supplies.component';
import { CgmscSuppliesDashComponent } from './component/Collector-Components/cgmsc-supplies-dash/cgmsc-supplies-dash.component';
import { DashProgressIstCountComponent } from './component/Infrastructure-Components/dash-progress-ist-count/dash-progress-ist-count.component';
import { DistrictProgressComponent } from './component/Infrastructure-Components/district-progress/district-progress.component';
import { DivisionProgressComponent } from './component/Infrastructure-Components/division-progress/division-progress.component';
import { InfrastructureHomeComponent } from './component/Infrastructure-Components/infrastructure-home/infrastructure-home.component';
import { SearchingWorkComponent } from './component/Infrastructure-Components/searching-work/searching-work.component';
import { WorkOrderComponent } from './component/Infrastructure-Components/work-order/work-order.component';
import { FacilityWiseStockComponent } from './component/Collector-Components/facility-wise-stock/facility-wise-stock.component';

import { HandoverComponent } from './component/Infrastructure-Components/handover/handover.component';
import { LandIssueComponent } from './component/Infrastructure-Components/land-issue/land-issue.component';
import { EngineerWorksComponent } from './component/Infrastructure-Components/engineer-works/engineer-works.component';

import { DistDHSStockComponent } from './component/Collector-Components/dist-dhsstock/dist-dhsstock.component';
import { DeliveryComponent } from './component/Collector-Components/delivery/delivery.component';
import { TechnicalSanctionComponent } from './component/Infrastructure-Components/technical-sanction/technical-sanction.component';
import { LiveTenderComponent } from './component/Infrastructure-Components/live-tender/live-tender.component';
import { TenderEvaluationComponent } from './component/Infrastructure-Components/tender-evaluation/tender-evaluation.component';
import { PriceEvaluationComponent } from './component/Infrastructure-Components/price-evaluation/price-evaluation.component';
import { ToBeTenderComponent } from './component/Infrastructure-Components/to-be-tender/to-be-tender.component';
import { CgmscFieldStockComponent } from './cgmsc-field-stock/cgmsc-field-stock.component';
import { AdministrativeSanctionComponent } from './component/Infrastructure-Components/administrative-sanction/administrative-sanction.component';
import { HomeSearchComponent } from './component/home-search/home-search.component';
import { RunningWorkComponent } from './component/Infrastructure-Components/running-work/running-work.component';
import { FinanceDashComponent } from './Finance-Dashboard/finance-dash/finance-dash.component';
import { PublicViewComponent } from './component/Public-View/public-view/public-view.component';
import { QcDashboardComponent } from './component/QC/qc-dashboard/qc-dashboard.component';
import { SidebarPublicComponent } from './sidebar-public/sidebar-public.component';
import { SchemeWiseDetailsComponent } from './component/Infrastructure-Components/scheme-wise-details/scheme-wise-details.component';
import { DhsdashComponent } from './component/DHS-Components/dhsdash/dhsdash.component';
import { FacilityStockStatus } from './component/DHS-Components/facility-stock-status/facility-stock-status';
import { DHSStockAvailabilityAndMonitoring } from './component/DHS-Components/dhsstock-availability-and-monitoring/dhsstock-availability-and-monitoring';
import { DHSBatchStockMonitoring } from './component/DHS-Components/dhsbatch-stock-monitoring/dhsbatch-stock-monitoring';
import { CMEDashboardComponent } from './CME/cme-dashboard/cme-dashboard.component';
import { InfrastructurePublicViewComponent } from './component/Infrastructure-Components/infrastructure-public-view/infrastructure-public-view.component';
import { AttendanceDashComponent } from './component/Attendence/attendance-dash/attendance-dash.component';
// import { TenderStatusDashComponent } from './component/tender-status /tender-status-dash/tender-status-dash.component';
// import { ConversationHodCgmscComponent } from './component/tender-status /conversation-hod-cgmsc/conversation-hod-cgmsc.component';
import { EqpDashComponent } from './Equipment-Dashboard/eqp-dash/eqp-dash.component';
import { InfraDashComponent } from './component/Infrastructure-Components/infra-dash/infra-dash.component';
import { AdminDashComponent } from './Admin-HR/admin-dash/admin-dash.component';
import { CgmscInstituteWiseIssuanceComponent } from './CME/cgmsc-institute-wise-issuance/cgmsc-institute-wise-issuance.component';
import { ConversationHodCgmscComponent } from './component/tender-status/conversation-hod-cgmsc/conversation-hod-cgmsc.component';
import { TenderStatusDashComponent } from './component/tender-status/tender-status-dash/tender-status-dash.component';
import { TenderStatusDashCmeComponent } from './CME/tender-status-dash-cme/tender-status-dash-cme.component';
import { ConsumptionPatternTabComponent } from './component/DHS-Components/distribution-tab/consumption-pattern-tab/consumption-pattern-tab.component';
import { SupplierPendingPaymentsComponent } from './component/Supplier/supplier-pending-payments/supplier-pending-payments.component';

import { WHWiseStockOutComponent } from './component/wh-wise-stock-out/wh-wise-stock-out.component';

import { RcValidStatusComponent } from './rcdetail-report/rc-valid-status/rc-valid-status/rc-valid-status.component';
import { AnalysisTabComponent } from './component/analysis-tab/analysis-tab.component';

import { ComplaintTHospitalBuConstructionComponent } from './component/Infrastructure-Components/complaint-t-hospital-bu-construction/complaint-t-hospital-bu-construction.component';
import { ComplainsReportComponent } from './component/Infrastructure-Components/complains-report/complains-report.component';

import { AnalysisGraphComponent } from './component/analysis-graph/analysis-graph/analysis-graph.component';
import { CmeLiftingStatusComponent } from './CME/cme-lifting-status/cme-lifting-status.component';
import { WarehouseWiseTabsComponent } from './component/warehouse-wise-tabs/warehouse-wise-tabs.component';
import { HoldBatchHistoryComponent } from './component/QC/hold-batch-history/hold-batch-history.component';
import { NonSupplyComponent } from './component/non-supply/non-supply.component';
import { DmeFacNocComponent } from './component/dme-fac-noc/dme-fac-noc.component';
import { TenderStatusPbiComponent } from './component/tender-status-pbi/tender-status-pbi.component';
import { PowerbidashComponent } from './powerbidash/powerbidash.component';
import { PbiPoPlanningComponent } from './component/pbi-po-planning/pbi-po-planning.component';
import { DmeFacNocDashComponent } from './component/dme-fac-noc-dash/dme-fac-noc-dash.component';
import { TenderStatusOracleComponent } from './component/tender-status-oracle/tender-status-oracle.component';
import { PoPlanningComponent } from './component/ORACLE-DASHBOARD/po-planning/po-planning.component';
import { NearExpiryOracleComponent } from './component/near-expiry-oracle/near-expiry-oracle.component';
import { PipelineSuppliesOracleComponent } from './component/pipeline-supplies-oracle/pipeline-supplies-oracle.component';
import { CurrentStockOracleComponent } from './component/ORACLE-DASHBOARD/current-stock-oracle/current-stock-oracle.component';
import { ABCVEDSDEAnalysisOracleComponent } from './component/abc-ved-sde-analysis-oracle/abc-ved-sde-analysis-oracle.component';
import { QCAnalysisOracleComponent } from './qc-analysis-oracle/qc-analysis-oracle.component';
import { FacilityInformationOracleComponent } from './component/facility-information-oracle/facility-information-oracle.component';
import { PoPlanningOracleTabComponent } from './component/ORACLE-DASHBOARD/po-planning-oracle-tab/po-planning-oracle-tab.component';
import { CurrentStockOracleTabComponent } from './component/ORACLE-DASHBOARD/current-stock-oracle-tab/current-stock-oracle-tab.component';
import { TenderStatusOracleTabComponent } from './component/ORACLE-DASHBOARD/tender-status-oracle-tab/tender-status-oracle-tab.component';
import { InventoryManagementComponent } from './component/ORACLE-DASHBOARD/inventory-management/inventory-management.component';
import { TenderManagementComponent } from './component/ORACLE-DASHBOARD/tender-management/tender-management.component';
import { PaymentStatusDashboard } from './component/ORACLE-DASHBOARD/payment-status-dashboard/payment-status-dashboard';
import { FitUnFit } from './component/fit-un-fit/fit-un-fit';
import { RCPOPlanning } from './component/ORACLE-DASHBOARD/rcpo-planning/rcpo-planning';
import { ConsumptionBasedPoPlanning } from './component/ORACLE-DASHBOARD/consumption-based-po-planning/consumption-based-po-planning';
import { InterWarehouseAlertPlanning } from './component/ORACLE-DASHBOARD/inter-warehouse-alert-planning/inter-warehouse-alert-planning';
import { PipelineStatus } from './component/ORACLE-DASHBOARD/pipeline-status/pipeline-status';
import { ExpiredItems } from './component/ORACLE-DASHBOARD/expired-items/expired-items';
import { WarehouseStockOracle } from './component/ORACLE-DASHBOARD/warehouse-stock-oracle/warehouse-stock-oracle';
import { PayementStatusInsights } from './component/ORACLE-DASHBOARD/payement-status-insights/payement-status-insights';
import { SupplierPipelinevsStockPosition } from './component/ORACLE-DASHBOARD/supplier-pipelinevs-stock-position/supplier-pipelinevs-stock-position';
import { SecurityDepositPendingMonitoring } from './component/ORACLE-DASHBOARD/security-deposit-pending-monitoring/security-deposit-pending-monitoring';
import { SecurityDepositReleasedMonitoring } from './component/ORACLE-DASHBOARD/security-deposit-released-monitoring/security-deposit-released-monitoring';
import { EMdMonitoringAndInsights } from './component/ORACLE-DASHBOARD/emd-monitoring-and-insights/emd-monitoring-and-insights';
import { InwardAnalyticsAndInsights } from './component/ORACLE-DASHBOARD/inward-analytics-and-insights/inward-analytics-and-insights';
import { DeliveryStatusMonitoring } from './component/ORACLE-DASHBOARD/delivery-status-monitoring/delivery-status-monitoring';
import { SDAcknowledgementInsights } from './component/ORACLE-DASHBOARD/sdacknowledgement-insights/sdacknowledgement-insights';
import { ExecutiveSupplyChain } from './component/ORACLE-DASHBOARD/executive-supply-chain/executive-supply-chain';
import { PayementApprovals } from './Finance-Dashboard/payement-approvals/payement-approvals';
import { WarehouseIndentPendingActivityMonitoring } from './component/ORACLE-DASHBOARD/warehouse-indent-pending-activity-monitoring/warehouse-indent-pending-activity-monitoring';
import { WarehouseIssuanceActivityMonitoring } from './component/ORACLE-DASHBOARD/warehouse-issuance-activity-monitoring/warehouse-issuance-activity-monitoring';
import { QCSampleStatusAndTrackingInsights } from './component/ORACLE-DASHBOARD/qcsample-status-and-tracking-insights/qcsample-status-and-tracking-insights';
import { SupplierComplianceAndGrievance } from './component/ORACLE-DASHBOARD/supplier-compliance-and-grievance/supplier-compliance-and-grievance';
import { Qclab } from './component/ORACLE-DASHBOARD/QC/qclab/qclab';
import { QcCourier } from './component/ORACLE-DASHBOARD/QC/qc-courier/qc-courier';
import { QcLabMonitoring } from './component/ORACLE-DASHBOARD/QC/qc-lab-monitoring/qc-lab-monitoring';
import { QcWarehouseMonitoring } from './component/ORACLE-DASHBOARD/QC/qc-warehouse-monitoring/qc-warehouse-monitoring';
import { AamStockStatus } from './component/ORACLE-DASHBOARD/aam-stock-status/aam-stock-status';
import { AamNearExpiryMonitoring } from './component/ORACLE-DASHBOARD/aam-near-expiry-monitoring/aam-near-expiry-monitoring';
import { AmmFacilityMonitoring } from './component/ORACLE-DASHBOARD/amm-facility-monitoring/amm-facility-monitoring';
import { AamFacilityPerformance } from './component/ORACLE-DASHBOARD/aam-facility-performance/aam-facility-performance';
import { AamFacilityIndent } from './component/ORACLE-DASHBOARD/aam-facility-indent/aam-facility-indent';
import { AamFacilityCurrentStock } from './component/ORACLE-DASHBOARD/aam-facility-current-stock/aam-facility-current-stock';
import { FacAiVsIssuanceStocks } from './component/ORACLE-DASHBOARD/fac-ai-vs-issuance-stocks/fac-ai-vs-issuance-stocks';
import { MedicalCollegeHospitalNocAnalytics } from './component/ORACLE-DASHBOARD/medical-college-hospital-noc-analytics/medical-college-hospital-noc-analytics';
import { ZeroQtyFinalApprovalPending } from './component/ORACLE-DASHBOARD/QC/zero-qty-final-approval-pending/zero-qty-final-approval-pending';
import { CourierDeliveredAgencyReceiptPendingHoQc } from './component/ORACLE-DASHBOARD/QC/courier-delivered-agency-receipt-pending-ho-qc/courier-delivered-agency-receipt-pending-ho-qc';
import { LabResultUploadedFinalQcApprovalPending } from './component/ORACLE-DASHBOARD/QC/lab-result-uploaded-final-qc-approval-pending/lab-result-uploaded-final-qc-approval-pending';
import { QCSampleStatusLabReceivedUnderTransit } from './component/ORACLE-DASHBOARD/QC/qcsample-status-lab-received-under-transit/qcsample-status-lab-received-under-transit';
import { FinalResultAwaitingafterEmpaneledLabResult } from './component/ORACLE-DASHBOARD/QC/final-result-awaitingafter-empaneled-lab-result/final-result-awaitingafter-empaneled-lab-result';
import { CurrentSampleStatusTATMonitoring } from './component/ORACLE-DASHBOARD/QC/current-sample-status-tatmonitoring/current-sample-status-tatmonitoring';
import { QCSampleTrackingUnderEmpanelledLab } from './component/ORACLE-DASHBOARD/QC/qcsample-tracking-under-empanelled-lab/qcsample-tracking-under-empanelled-lab';
import { CgmscQcPendingStatus } from './component/ORACLE-DASHBOARD/QC/cgmsc-qc-pending-status/cgmsc-qc-pending-status';
import { QcPerformance } from './component/ORACLE-DASHBOARD/QC/qc-performance/qc-performance';
import { QcFinalApprovalPending } from './component/ORACLE-DASHBOARD/QC/qc-final-approval-pending/qc-final-approval-pending';

import { QcPendencyMonitoring } from './component/ORACLE-DASHBOARD/QC/qc-pendency-monitoring/qc-pendency-monitoring';

import { QCSampleStageMonitoring } from './component/ORACLE-DASHBOARD/QC/qcsample-stage-monitoring/qcsample-stage-monitoring';
import { QcBatchesReportSummary } from './component/ORACLE-DASHBOARD/qc-batches-report-summary/qc-batches-report-summary';
import { WhHoQcSampleTransitCourierPendingHo } from './component/ORACLE-DASHBOARD/wh-ho-qc-sample-transit-courier-pending-ho/wh-ho-qc-sample-transit-courier-pending-ho';
import { WhHoQcSampleTransitCourierLab } from './component/ORACLE-DASHBOARD/wh-ho-qc-sample-transit-courier-lab/wh-ho-qc-sample-transit-courier-lab';
import { BatchDecisionPendingZeroQtyReceipts } from './component/ORACLE-DASHBOARD/batch-decision-pending-zero-qty-receipts/batch-decision-pending-zero-qty-receipts';
import { POFileStatusInsightsTechnical } from './component/TECHNICAL/pofile-status-insights-technical/pofile-status-insights-technical';
import { DHSFacilityStock } from './component/DHS-Components/dhsfacility-stock/dhsfacility-stock';
import { StockOuAndStockAvailabilityInWarehouse } from './component/ORACLE-DASHBOARD/stock-ou-and-stock-availability-in-warehouse/stock-ou-and-stock-availability-in-warehouse';
import { ItemWiseStock } from './component/ORACLE-DASHBOARD/item-wise-stock/item-wise-stock';
import { FitUnFitInfrastructure } from './component/fit-un-fit-infrastructure/fit-un-fit-infrastructure';
import { PaidBillinfra } from './component/paid-billinfra/paid-billinfra';
import { RunningWorksReports } from './component/Infrastructure-Components/running-works-reports/running-works-reports';
import { PipelineSupplyTabs } from './component/ORACLE-DASHBOARD/pipeline-supply-tabs/pipeline-supply-tabs';
import { NearExpiryDrugs } from './component/ORACLE-DASHBOARD/near-expiry-utilization/near-expiry-drugs/near-expiry-drugs';
import { NearExpiryConsumables } from './component/ORACLE-DASHBOARD/near-expiry-utilization/near-expiry-consumables/near-expiry-consumables';
import { NearExpiryAyushDrugs } from './component/ORACLE-DASHBOARD/near-expiry-utilization/near-expiry-ayush-drugs/near-expiry-ayush-drugs';
import { NearExpiryReagents } from './component/ORACLE-DASHBOARD/near-expiry-utilization/near-expiry-reagents/near-expiry-reagents';
import { FundReleaseManagement } from './fund-release-management/fund-release-management';
import { DeliveryPerformanceInsights } from './component/ORACLE-DASHBOARD/delivery-performance-insights/delivery-performance-insights';
import { DrugsPipelineStatusPOGiven } from './component/ORACLE-DASHBOARD/drugs-pipeline-status-po-given/drugs-pipeline-status-po-given';
import { RunningWorkMap } from './component/Infrastructure-Components/running-work-map/running-work-map';
import { OpeningBalanceRpoComponent } from './component/opening-balance-rpo/opening-balance-rpo.component';

import { ContractApplyDetails } from './component/contract-apply-details/contract-apply-details';

import { Aamfacilityperformance } from './component/ORACLE-DASHBOARD/aamfacilityperformance/aamfacilityperformance';
import { AamFacilityIndentComponent } from './component/ORACLE-DASHBOARD/aamfacilityindent/aam-facility-indent.component';
import { AamFacilityStockPositionComponent } from './component/ORACLE-DASHBOARD/aam-facility-stock-position/aam-facility-stock-position.component';
import { DhsNonAamFacilitiesDeliveryReceipt } from './component/ORACLE-DASHBOARD/dhs-non-aam-facilities-delivery-receipt/dhs-non-aam-facilities-delivery-receipt';
import { DhsAamShcFacilitiesDeliveryReceipt } from './component/ORACLE-DASHBOARD/dhs-aam-shc-facilities-delivery-receipt/dhs-aam-shc-facilities-delivery-receipt';
import { AnnualIndentVsWarehouseStock } from './component/ORACLE-DASHBOARD/annual-indent-vs-warehouse-stock/annual-indent-vs-warehouse-stock';

// import { ConversationHodCgmscComponent } from './component/tender-status /conversation-hod-cgmsc/conversation-hod-cgmsc.component';
// import { TenderStatusDashComponent } from './component/tender-status /tender-status-dash/tender-status-dash.component';






const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'collector-login', component: CollectorLoginComponent },
  { path: 'otp', component: OtpComponent },
  { path: 'public-view1', component: PublicViewComponent },
  { path: 'public-view', component: SidebarPublicComponent },
  { path: 'Infrastructure-Public-View', component: InfrastructurePublicViewComponent },

  { path: 'logout', component: LogoutComponent, canActivate: [RouteGuardService] },
  { path: 'home', component: CategorySelectionComponent, canActivate: [RouteGuardService] },

  // MD routes
  { path: 'welcome', component: HomeComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Finance Consultant', 'Chairman', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM', 'CME', 'DME1', 'Collector', 'Warehouse', 'SE', 'HO_Infra', 'Division', 'DM PO', 'SSO', 'Logi Cell','SUBE','AE'] } },
  { path: 'dhsdash', component: DhsdashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'CME', 'DME1', 'Collector', 'Warehouse', 'SE', 'HO_Infra', 'Division', 'DM PO', 'SSO', 'Logi Cell'] } },
  { path: 'facility-stock-status', component: FacilityStockStatus, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'CME', 'DME1', 'Collector', 'Warehouse', 'SE', 'HO_Infra', 'Division', 'DM PO', 'SSO', 'Logi Cell'] } },
  { path: 'dhs-stock-availability-monitoring', component: DHSStockAvailabilityAndMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'CME', 'DME1', 'Collector', 'Warehouse', 'SE', 'HO_Infra', 'Division', 'DM PO', 'SSO', 'Logi Cell'] } },
  { path: 'dhs-batch-stock-monitoring', component: DHSBatchStockMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'CME', 'DME1', 'Collector', 'Warehouse', 'SE', 'HO_Infra', 'Division', 'DM PO', 'SSO', 'Logi Cell'] } },
  { path: 'cmedash', component: CMEDashboardComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'CME', 'DME1', 'Collector', 'Warehouse', 'SE', 'HO_Infra', 'Division', 'DM PO', 'SSO', 'Logi Cell'] } },
  // {path:'autocomplete',component:AutocompleteComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman']} },
  // {path:'input',component:InputComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman']} },
  { path: 'card', component: CardComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'Collector'] } },
  // {path:'slider',component:SliderComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman']} },
  // {path:'table',component:TableComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman']} },
  { path: 'form', component: FormdesignComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  // {path:'associate',component:AssociateComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman']} },
  { path: 'Rcdetail', component: RCDetailReportComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME', 'Tenders'] } },
  { path: 'complaints', component: ComplaintsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  { path: 'apex', component: ApexChartComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'dispatchPending', component: DispatchPendingComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  { path: 'receiptPending', component: ReceiptPendingComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'installationPending', component: InstallationPendingComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'dhs', component: DHSComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  { path: 'dhs-one', component: DispatchPendingOneComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },


  // gm routes
  { path: 'emd', component: EmdComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  { path: 'emd-pending', component: EmdPendingComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  { path: 'emd-released', component: EmdReleasedComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  { path: 'emd-pending-tenderwise', component: EmdPendingTenderwiseComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  { path: 'emd-dashboard', component: EmdDashboardComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },
  //whstock abstract
  { path: 'whStockAbstract', component: WhStockAbstractComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'CME', 'DME1', 'SSO', 'Logi Cell'] } },
  { path: 'drugs', component: WhStockDrugsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'consumables', component: WhStockConsumablesComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'reagent', component: WhStockReagentComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'stockDetails', component: CGMSCStockDetailsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'QC', 'QC2', 'Warehouse', 'Collector', 'SSO', 'Logi Cell'] } },


  // indent pending 
  { path: 'IndentPendingWHdash', component: IndentPendingWhDasComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Warehouse', 'Collector', 'SSO', 'Logi Cell'] } },
  // {path:'IndentPendingWH',component:IndentPendingWHComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman']} },
  { path: 'ReagentIndentPendingWH', component: ReagentIndentPendingWhComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },

  //cgmsc stock 
  { path: 'stockDetailsDrugs', component: CgmscstockDrugsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'QC', 'QC2', 'Warehouse', 'Collector'] } },
  { path: 'stockDetailsConsumables', component: CgmscstockConsumablesComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'QC', 'QC2', 'Warehouse', 'Collector'] } },
  { path: 'stockDetailsAyush', component: CgmscstockAyushComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'QC', 'QC2', 'Warehouse', 'Collector'] } },
  { path: 'stockDetailsReagent', component: CgmscstockReagentComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'QC', 'QC2', 'Warehouse', 'Collector'] } },

  // near expiry
  { path: 'nearExpiry', component: NearExpiryComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'near-expiry-drugs', component: NearExpiryDrugs, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'near-expiry-consumables', component: NearExpiryConsumables, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'near-expiry-ayush-drugs', component: NearExpiryAyushDrugs, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'near-expiry-reagents', component: NearExpiryReagents, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Warehouse', 'SSO', 'Logi Cell'] } },
  // {path:'nearExpiry',component:NearExpiryTabComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman','CME','DME1','DHS','DHS STORE','Warehouse','SSO','Logi Cell']} },

  // reagent issue
  { path: 'ReagentIssue', component: ReagentIssueComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'MDGMT', 'TPOBME'] } },

  //qc pendings
  { path: 'QcPendings', component: QcPendingsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'QC', 'QC2'] } },
  { path: 'nocApproval', component: NocApprovalComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'noc', component: NOCComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program'] } },
  { path: 'iwhPending', component: IwhPendingComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'Tenders'] } },
  { path: 'qc-lab-send', component: QCLabSendComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'QC', 'QC2'] } },
  // {path:'distribution',component:DistributionComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['SEC1', 'Chairman','DHS','DHS STORE','CME','DME1','Collector']} },
  { path: 'qc-dash', component: QcDasboardLabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'QC', 'QC2'] } },
  { path: 'vehicleTracking', component: VehicleTrackingComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse'] } },
  { path: 'intransitIssues', component: InTransitIssuesComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['Warehouse'] } },
  { path: 'EdlNonEdlIssuePercentSummary', component: EdlNonEdlIssuePercentSummaryComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS STORE', 'CME', 'DME1', 'DHS', 'DHS STORE'] } },
  { path: 'IssuePerWisePerClick', component: IssuePerWisePerClickComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE'] } },
  { path: 'IssuedPerWise', component: IssuedPerWiseComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE'] } },
  { path: 'DistrictWiseStk', component: DistrictWiseStockComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE'] } },
  { path: 'DdlItemWiseInHandQty', component: DdlItemWiseInHandQtyComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Collector'] } },
  { path: 'DistFACwiseStockPostionNew', component: DistFACwiseStockPostionNewComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Collector'] } },
  { path: 'SeasonDrugs', component: SeasonDrugsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Warehouse', 'Collector', 'SSO', 'Logi Cell'] } },
  { path: 'WarehouseInfo', component: WarehouseInfoComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Collector', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'FacCoverage', component: FacCoverageComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'DHS', 'DHS STORE', 'Collector', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'StockSummaryBalanceIndent', component: StockSummaryBalanceIndentComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'timetakenBySupplier', component: TimeTakenBySupplierComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'PaidTimeTaken', component: PaidTimeTakenComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1'] } },
  // {path:'QcTimeTaken',component:QCTimeTakenYearwiseComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','DHS STORE']} },
  { path: 'QcTimeTaken', component: QCTimeTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1'] } },
  { path: 'StockoutSummary', component: StockoutSummaryComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'HODYearWiseIssuance', component: HODYearWiseIssuanceComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['Collector'] } },
  { path: 'GrowthInProcurment', component: GrowthInProcurmentComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'GM Finance', 'DMFin'] } },
  { path: 'GrowthInProcurmentTab', component: GrowthInProcurmentTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'GM Finance', 'DMFin'] } },
  // {path:'DirectorateAIDetails',component:DirectorateAIDetailsComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','DHS STORE']} },
  { path: 'distribution', component: DistributionTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'DMFin', 'GM Finance'] } },
  { path: 'DropAppWarehousePerformance', component: DropAppWarehousePerformanceComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'CME', 'DME1', 'Collector'] } },
  // {path:'cgmsc-supplies',component:CgmscSuppliesComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['Collector']} },
  { path: 'cgmsc-supplies', component: CgmscSuppliesDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['Collector'] } },

  { path: 'InfrastructureHome', component: InfrastructureHomeComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'DashProgressIstCount', component: DashProgressIstCountComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'SearchingWork', component: SearchingWorkComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'DistrictProgress', component: DistrictProgressComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'DivisionProgress', component: DivisionProgressComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'WorkOrder', component: WorkOrderComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'FacilityWiseStock', component: FacilityWiseStockComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector'] } },

  { path: 'Handover', component: HandoverComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'LandIssue', component: LandIssueComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'EngineerWorks', component: EngineerWorksComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'TechnicalSanction', component: TechnicalSanctionComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'LiveTender', component: LiveTenderComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'TenderEvaluation', component: TenderEvaluationComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'PriceEvaluation', component: PriceEvaluationComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'GM Finance', 'DMFin'] } },
  { path: 'ToBeTender', component: ToBeTenderComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'AdministrativeSanction', component: AdministrativeSanctionComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'RunningWork', component: RunningWorkComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'RunningWorksReports', component: RunningWorksReports, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'SchemeWiseDetails', component: SchemeWiseDetailsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'institute-wise-issuance', component: CgmscInstituteWiseIssuanceComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'SSO', 'Logi Cell'] } },
  { path: 'Complaint-Types-Hospital-Building-Con', component: ComplaintTHospitalBuConstructionComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'SSO', 'Logi Cell'] } },
  { path: 'ComplainsReport', component: ComplainsReportComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'SSO', 'Logi Cell'] } },


  { path: 'DistDHSStock', component: DistDHSStockComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector'] } },
  { path: 'Devlivery', component: DeliveryComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse'] } },
  { path: 'field-stock', component: CgmscFieldStockComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'home-search', component: HomeSearchComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse'] } },
  { path: 'finance-dash', component: FinanceDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse', 'GM Finance', 'DMFin', 'DM PO'] } },
  { path: 'qc-dashboard', component: QcDashboardComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2'] } },
  { path: 'attendance-dash', component: AttendanceDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'tender-status', component: TenderStatusDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'tender-status-pbi', component: TenderStatusPbiComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'po-planning-pbi', component: PbiPoPlanningComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  // {path:'po-planning-oracle',component:PoPlanningComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','DHS STORE','SEC1', 'Chairman','CME','DME1','Warehouse','DM PO','QC','QC2','Tenders','Division']} },
  { path: 'po-planning-oracle', component: PoPlanningOracleTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  // {path:'oracle-dashboard',component:TenderStatusOracleComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','DHS STORE','SEC1', 'Chairman','CME','DME1','Warehouse','DM PO','QC','QC2','Tenders','Division']} },
  { path: 'oracle-dashboard', component: TenderStatusOracleTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'inventory-management', component: InventoryManagementComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'tender-management', component: TenderManagementComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'Near-Expiry-Oracle', component: NearExpiryOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'FacilityInformationOracle', component: FacilityInformationOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'PipelineSuppliesOracle', component: PipelineSuppliesOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'PipelineStatusOracle', component: PipelineStatus, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'pipeline-supply', component: PipelineSupplyTabs, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  // {path:'CurrentStockOracle',component:CurrentStockOracleComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','DHS STORE','SEC1', 'Chairman','CME','DME1','Warehouse','DM PO','QC','QC2','Tenders','Division']} },
  { path: 'CurrentStockOracle', component: CurrentStockOracleTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'ABCVEDSDEAnalysisOracle', component: ABCVEDSDEAnalysisOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'QCAnalysisOracle', component: QCAnalysisOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'powerbidash', component: PowerbidashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'tender-status-cme', component: TenderStatusDashCmeComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'conversationHodCgmsc', component: ConversationHodCgmscComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2'] } },
  { path: 'eqp-dash', component: EqpDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'Collector', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'MDGMT', 'TPOBME', 'Tenders', 'Division'] } },
  { path: 'infra-dash', component: InfraDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Division'] } },
  { path: 'admin-dash', component: AdminDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'Collector', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'consumption-pattern', component: ConsumptionPatternTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'supplier-pending', component: SupplierPendingPaymentsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'cme-lifting-dash', component: CmeLiftingStatusComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },

  { path: 'WHWiseStockOut', component: WHWiseStockOutComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },

  { path: 'rc-valid-status', component: RcValidStatusComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'analysis', component: AnalysisTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },

  { path: 'analysis-graph', component: AnalysisGraphComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'w-wise', component: WarehouseWiseTabsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'holdbatchhistory', component: HoldBatchHistoryComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'nonsupply', component: NonSupplyComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  // {path:'dmefacnoc',component:DmeFacNocComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','DHS STORE','SEC1', 'Chairman','SE','HO_Infra','CME','DME1','Warehouse','DM PO','QC','QC2','HR']}},
  { path: 'dmefacnoc', component: DmeFacNocDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },

  { path: 'InfrastructureHome', component: InfrastructureHomeComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'DashProgressIstCount', component: DashProgressIstCountComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'SearchingWork', component: SearchingWorkComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'DistrictProgress', component: DistrictProgressComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'DivisionProgress', component: DivisionProgressComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'WorkOrder', component: WorkOrderComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'SE', 'HO_Infra', 'Division', 'Collector'] } },
  { path: 'FacilityWiseStock', component: FacilityWiseStockComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector'] } },

  { path: 'Handover', component: HandoverComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'LandIssue', component: LandIssueComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'EngineerWorks', component: EngineerWorksComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'TechnicalSanction', component: TechnicalSanctionComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'LiveTender', component: LiveTenderComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'TenderEvaluation', component: TenderEvaluationComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'PriceEvaluation', component: PriceEvaluationComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'GM Finance', 'DMFin'] } },
  { path: 'ToBeTender', component: ToBeTenderComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'AdministrativeSanction', component: AdministrativeSanctionComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'RunningWork', component: RunningWorkComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'SchemeWiseDetails', component: SchemeWiseDetailsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division'] } },
  { path: 'institute-wise-issuance', component: CgmscInstituteWiseIssuanceComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'SSO', 'Logi Cell'] } },
  { path: 'Complaint-Types-Hospital-Building-Con', component: ComplaintTHospitalBuConstructionComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'SSO', 'Logi Cell'] } },
  { path: 'ComplainsReport', component: ComplainsReportComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'SE', 'HO_Infra', 'Division', 'SSO', 'Logi Cell'] } },


  { path: 'DistDHSStock', component: DistDHSStockComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector'] } },
  { path: 'Devlivery', component: DeliveryComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse'] } },
  { path: 'field-stock', component: CgmscFieldStockComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse', 'SSO', 'Logi Cell'] } },
  { path: 'home-search', component: HomeSearchComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse'] } },
  { path: 'finance-dash', component: FinanceDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Collector', 'Warehouse', 'GM Finance', 'DMFin', 'DM PO'] } },
  { path: 'qc-dashboard', component: QcDashboardComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2'] } },
  { path: 'attendance-dash', component: AttendanceDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'tender-status', component: TenderStatusDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'tender-status-pbi', component: TenderStatusPbiComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'po-planning-pbi', component: PbiPoPlanningComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  // {path:'po-planning-oracle',component:PoPlanningComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','SEC1', 'Chairman','CME','DME1','Warehouse','DM PO','QC','QC2','Tenders','Division']} },
  { path: 'po-planning-oracle', component: PoPlanningOracleTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  // {path:'oracle-dashboard',component:TenderStatusOracleComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','SEC1', 'Chairman','CME','DME1','Warehouse','DM PO','QC','QC2','Tenders','Division']} },
  { path: 'oracle-dashboard', component: TenderStatusOracleTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'Near-Expiry-Oracle', component: NearExpiryOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'Expired-Items-Oracle', component: ExpiredItems, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'delivery-performance-insights-oracle', component: DeliveryPerformanceInsights, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'Warehouse-Stock-Oracle', component: WarehouseStockOracle, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },

  { path: 'FacilityInformationOracle', component: FacilityInformationOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'PipelineSuppliesOracle', component: PipelineSuppliesOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  // {path:'CurrentStockOracle',component:CurrentStockOracleComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','SEC1', 'Chairman','CME','DME1','Warehouse','DM PO','QC','QC2','Tenders','Division']} },
  { path: 'PaymentStatusDashboard', component: PaymentStatusDashboard, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'CurrentStockOracle', component: CurrentStockOracleTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'ABCVEDSDEAnalysisOracle', component: ABCVEDSDEAnalysisOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'QCAnalysisOracle', component: QCAnalysisOracleComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'powerbidash', component: PowerbidashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'tender-status-cme', component: TenderStatusDashCmeComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'conversationHodCgmsc', component: ConversationHodCgmscComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2'] } },
  { path: 'eqp-dash', component: EqpDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'Collector', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'MDGMT', 'TPOBME', 'Tenders', 'Division'] } },
  { path: 'infra-dash', component: InfraDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Division'] } },
  { path: 'admin-dash', component: AdminDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'consumption-pattern', component: ConsumptionPatternTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'supplier-pending', component: SupplierPendingPaymentsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'cme-lifting-dash', component: CmeLiftingStatusComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },

  { path: 'WHWiseStockOut', component: WHWiseStockOutComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },

  { path: 'rc-valid-status', component: RcValidStatusComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'analysis', component: AnalysisTabComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'DHS STORE', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },

  { path: 'analysis-graph', component: AnalysisGraphComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'w-wise', component: WarehouseWiseTabsComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'holdbatchhistory', component: HoldBatchHistoryComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'nonsupply', component: NonSupplyComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  // {path:'dmefacnoc',component:DmeFacNocComponent,canActivate:[RouteGuardService],data: { allowedRoles: ['DHS','SEC1', 'Chairman','SE','HO_Infra','CME','DME1','Warehouse','DM PO','QC','QC2','HR']}},
  { path: 'dmefacnoc', component: DmeFacNocDashComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'FitUnFit', component: FitUnFit, canActivate: [RouteGuardService], data: { allowedRoles: ['DHS', 'SEC1', 'Chairman', 'SE', 'HO_Infra', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'HR'] } },
  { path: 'consumption-based-po-planning', component: RCPOPlanning, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'rcpoplanning', component: ConsumptionBasedPoPlanning, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'interwarehousealertplanning', component: InterWarehouseAlertPlanning, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'PayementStatusInsightsOracle', component: PayementStatusInsights, canActivate: [RouteGuardService], data: { allowedRoles: ['DMFin', 'GM Finance', 'SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'pofile-status-insights-technical', component: POFileStatusInsightsTechnical, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'GM Finance', 'DMFin'] } },
  { path: 'dhsfacility-stock', component: DHSFacilityStock, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program'] } },
  { path: 'stock-ou-and-stock-availability-in-warehouse', component: StockOuAndStockAvailabilityInWarehouse, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program'] } },
  { path: 'item-wise-stock', component: ItemWiseStock, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program'] } },
  { path: 'supplierpipelinevsstockposition-oracle', component: SupplierPipelinevsStockPosition, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'securitydepositpendingmonitoring-oracle', component: SecurityDepositPendingMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['DMFin', 'GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'securitydepositreleasedmonitoring-oracle', component: SecurityDepositReleasedMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['DMFin', 'GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'EMDMonitoringAndInsights', component: EMdMonitoringAndInsights, canActivate: [RouteGuardService], data: { allowedRoles: ['DMFin', 'GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'inward-analytics-and-insights', component: InwardAnalyticsAndInsights, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'delivery-status-monitoring', component: DeliveryStatusMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division', 'Logi Cell'] } },
  { path: 'sdacknowledgement-insights', component: SDAcknowledgementInsights, canActivate: [RouteGuardService], data: { allowedRoles: ['SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'ExecutiveSupplyChain', component: ExecutiveSupplyChain, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'PayementApprovals', component: PayementApprovals, canActivate: [RouteGuardService], data: { allowedRoles: ['DMFin', 'GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'warehouse-indent-pending-activity-monitoring', component: WarehouseIndentPendingActivityMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'warehouse-issuance-activity-monitoring', component: WarehouseIssuanceActivityMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-sample-status-and-tracking-insights', component: QCSampleStatusAndTrackingInsights, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'supplier-compliance-and-grievance', component: SupplierComplianceAndGrievance, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qclab', component: Qclab, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-courier', component: QcCourier, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-lab-monitoring', component: QcLabMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-warehouse-monitoring', component: QcWarehouseMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'aam-stock-status', component: AamStockStatus, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'aam-near-expiry-monitoring', component: AamNearExpiryMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'amm-facility-monitoring', component: AmmFacilityMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'aam-facility-monitoring', redirectTo: 'amm-facility-monitoring', pathMatch: 'full' },
  { path: 'aam-facility-performance', component: AamFacilityPerformance, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1','DHS', 'DHS STORE', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'aam-facility-indent', component: AamFacilityIndent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1','DHS', 'DHS STORE', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'aam-facility-current-stock', component: AamFacilityCurrentStock, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1','DHS', 'DHS STORE', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'fac-ai-vs-issuance-stocks', component: FacAiVsIssuanceStocks, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'medical-college-hospital-noc-analytics', component: MedicalCollegeHospitalNocAnalytics, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'zero-qty-final-approval-pending', component: ZeroQtyFinalApprovalPending, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'courier-delivered-agency-receipt-pending-ho-qc', component: CourierDeliveredAgencyReceiptPendingHoQc, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'lab-result-uploaded-final-qc-approval-pending', component: LabResultUploadedFinalQcApprovalPending, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qcsample-status-lab-received-under-transit', component: QCSampleStatusLabReceivedUnderTransit, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'final-result-awaitingafter-empaneled-lab-result', component: FinalResultAwaitingafterEmpaneledLabResult, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'current-sample-status-tatmonitoring', component: CurrentSampleStatusTATMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qcsample-tracking-under-empanelled-lab', component: QCSampleTrackingUnderEmpanelledLab, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'cgmsc-qc-pending-status', component: CgmscQcPendingStatus, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-performance', component: QcPerformance, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-final-approval-pending', component: QcFinalApprovalPending, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-pendency-monitoring', component: QcPendencyMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qcsample-stage-monitoring', component: QCSampleStageMonitoring, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'qc-batches-report-summary', component: QcBatchesReportSummary, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'wh-ho-qc-sample-transit-courier-pending-ho', component: WhHoQcSampleTransitCourierPendingHo, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'wh-ho-qc-sample-transit-courier-lab', component: WhHoQcSampleTransitCourierLab, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'batch-decision-pending-zero-qty-receipts', component: BatchDecisionPendingZeroQtyReceipts, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'FitUnFitinfra', component: FitUnFitInfrastructure, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance','DMFin', 'SSO', 'SE', 'HO_Infra', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'PaidBills', component: PaidBillinfra, canActivate: [RouteGuardService], data: { allowedRoles: ['GM Finance', 'SSO', 'SE', 'HO_Infra', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'FundReleaseManagement', component: FundReleaseManagement, canActivate: [RouteGuardService], data: { allowedRoles: ['Chairman', 'GM Finance', 'SSO', 'SE', 'HO_Infra', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'DrugPipelineStatusPoGiven', component: DrugsPipelineStatusPOGiven, canActivate: [RouteGuardService], data: { allowedRoles: ['Chairman', 'GM Finance', 'SSO', 'SE', 'DHS', 'DHS STORE', 'SEC1', 'CME', 'DME1', 'DM PO', 'Tenders', 'SMIT', 'SM IT'] } },
  { path: 'RunningWorkMap', component: RunningWorkMap, canActivate: [RouteGuardService], data: { allowedRoles: ['Chairman', 'GM Finance', 'SSO', 'SE', 'HO_Infra', 'DHS', 'DHS STORE', 'SEC1', 'Chairman', 'CME', 'DME1', 'Warehouse', 'DM PO', 'QC', 'QC2', 'Tenders', 'Division'] } },
  { path: 'ContractApplyDetails', component: ContractApplyDetails, canActivate: [RouteGuardService], data: { allowedRoles: ['Division','SUBE','AE'] } },
  { path: 'drug-pipeline-status-po-given', redirectTo: 'DrugPipelineStatusPoGiven', pathMatch: 'full' },
  { path: 'aamfacilityperformance', component: Aamfacilityperformance , canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1','DHS', 'DHS STORE', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'aamfacilityindent', component: AamFacilityIndentComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'aam-facility-stock-position', component: AamFacilityStockPositionComponent, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'Chairman', 'DHS', 'DHS STORE', 'DHSP01', 'DHS Program', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'dhs-non-aam-facilities-delivery-receipt', component: DhsNonAamFacilitiesDeliveryReceipt, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'SMIT', 'SM IT', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'dhs-aam-shc-facilities-delivery-receipt', component: DhsAamShcFacilitiesDeliveryReceipt, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'SMIT', 'SM IT', 'Ayushman Arogya Mandir AAM', 'AAM'] } },
  { path: 'annual-indent-vs-warehouse-stock', component: AnnualIndentVsWarehouseStock, canActivate: [RouteGuardService], data: { allowedRoles: ['SEC1', 'SMIT', 'SM IT'] } },




  //#region public view 

  { path: 'OpeningBalanceRpo', component: OpeningBalanceRpoComponent },
  { path: 'RunningWorkMapPublicView', component: RunningWorkMap },
  { path: 'GrowthInProcurmentTabPublic', component: GrowthInProcurmentTabComponent },
  { path: 'distributionPublic', component: DistributionTabComponent },
  { path: 'DropAppWarehousePerformancePublic', component: DropAppWarehousePerformanceComponent },
  { path: 'IndentPendingWHdashPublic', component: IndentPendingWhDasComponent },
  { path: 'stockDetailsPublic', component: CGMSCStockDetailsComponent },
  { path: 'WarehouseInfoPublic', component: WarehouseInfoComponent },
  { path: 'DevliveryPublic', component: DeliveryComponent },
  { path: 'FacCoveragePublic', component: FacCoverageComponent },
  // infrasturcture
  // {path:'InfrastructureHomes',component:InfrastructureHomeComponent},
  { path: 'Infrastructure-Public-View', component: InfrastructurePublicViewComponent },
  { path: 'SearchingWorks', component: SearchingWorkComponent },
  { path: 'RunningWorks', component: RunningWorkComponent },
  { path: 'Handovers', component: HandoverComponent },
  { path: 'LandIssues', component: LandIssueComponent },
  { path: 'DivisionsProgress', component: DivisionProgressComponent },
  






  //#endregion


  { path: '**', redirectTo: 'login' }



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
