import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MenuServiceService {
  private selectedCategory:
    | 'DrugsConsumables'
    | 'EquipmentReagent'
    | 'Infrastructure'
    | 'Admin'
    | undefined;
  private menu: {
    [role: string]: {
      categories?: {
        [category: string]: {
          label: string;
          route: string;
          submenu?: any[];
          verified?: boolean;
        }[];
      };
      items?: {
        label: string;
        route: string;
        submenu?: any[];
        verified?: boolean;
      }[];
    };
  } = {
      SEC1: {
        categories: {
          DrugsConsumables: [
            { label: 'Home', route: '/home' },

            {
              label: 'Analytics Report',
              route: '',   // 👈 empty string or '/welcome' as placeholder
              submenu: [

                {
                  label: 'Logistics',
                  route: '',
                  submenu: [
                    { label: 'Expired Items', route: '/Expired-Items-Oracle' },
                    { label: 'Inter Warehouse Alert Planning', route: '/interwarehousealertplanning' },
                    { label: 'Near Expiry', route: '/Near-Expiry-Oracle' },
                    {
                      label: 'Near Expiry Vs. Utilization Analytics ( Next 6 Months)',
                      route: '',
                      submenu: [
                        { label: 'Near Expiry Drugs', route: '/near-expiry-drugs' },
                        { label: 'Near Expiry Consumables', route: '/near-expiry-consumables' },
                        { label: 'Near Expiry Ayush Drugs', route: '/near-expiry-ayush-drugs' },
                        { label: 'Near Expiry Reagents', route: '/near-expiry-reagents' }
                      ]
                    },

                    { label: 'Pipeline Status', route: '/PipelineStatusOracle' },
                    { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
                    { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
                    { label: 'Supplier Pipeline vs Stock Position', route: '/supplierpipelinevsstockposition-oracle' },
                    { label: 'Facility & Warehouse Stock Availability Status', route: '/dhsfacility-stock' },
                    { label: 'Stock Out & Stock Availability in Warehouse', route: '/stock-ou-and-stock-availability-in-warehouse' },
                    { label: 'Item wise Stock', route: '/item-wise-stock' },
                    
                    { label: 'Facility Annual Indent Vs. Issuance & Stocks', route: '/fac-ai-vs-issuance-stocks', verified: true },
                    { label: 'Annual Indent vs Warehouse Stock', route: '/annual-indent-vs-warehouse-stock', verified: true },
                    { label: 'DHS – Non AAM Facilities (Delivery & Receipt Status)', route: '/dhs-non-aam-facilities-delivery-receipt', verified: true },
                    { label: 'Medical College Hospital NOC Analytics', route: '/medical-college-hospital-noc-analytics', verified: true },
                    { label: 'Delivery Performance Insights', route: '/delivery-performance-insights-oracle', verified: true },

                  ]
                },
                {
                  label: 'AAM',
                  route: '',
                  submenu: [
                    { label: 'AAM Stock Status', route: '/aam-stock-status' },
                    { label: 'AAM Near Expiry Monitoring', route: '/aam-near-expiry-monitoring' },
                    { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring' },
                    { label: 'AAM Facility Performance', route: '/aam-facility-performance', verified: true},
                    { label: 'AAM Facility Indent', route: '/aamfacilityindent', verified: true },
                    // { label: 'AAM Facility Indent', route: '/aam-facility-indent' ,verified: true},
                    { label: 'AAM Facility Current Stock', route: '/aam-facility-current-stock',verified: true },
                    { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position', verified: true },
                    { label: 'DHS – AAM/SHC Facilities (Delivery & Receipt Status)', route: '/dhs-aam-shc-facilities-delivery-receipt', verified: true },
                    { label: 'DHS – Non AAM Facilities (Delivery & Receipt Status)', route: '/dhs-non-aam-facilities-delivery-receipt' , verified: true }

                  ]
                },
                {
                  label: 'Finance',
                  route: '',
                  submenu: [
                    { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
                    { label: 'PO File Status Insights (Technical)', route: '/pofile-status-insights-technical' },
                    { label: 'Security Deposit Pending Monitoring', route: '/securitydepositpendingmonitoring-oracle' },
                    { label: 'Security Deposit Released Monitoring', route: '/securitydepositreleasedmonitoring-oracle' },
                    { label: 'EMD Monitoring & Insights (FY 2021–Present)', route: '/EMDMonitoringAndInsights' },
                    { label: 'SD Acknowledgement Insights', route: '/sdacknowledgement-insights' },
                  ]
                },
                {
                  label: 'QC',
                  route: '',
                  submenu: [
                    { label: 'Current Sample Status & TAT Monitoring', route: '/current-sample-status-tatmonitoring', verified: true },
                    { label: 'QC Sample Empaneled Labs & In-Transit Pendency', route: '/qcsample-status-lab-received-under-transit', verified: true },
                    { label: 'Final Result Declaration-Awaiting', route: '/final-result-awaitingafter-empaneled-lab-result', verified: true },
                    { label: 'Empaneled Lab Performance', route: '/qcsample-tracking-under-empanelled-lab', verified: true },
                    { label: 'QC Final Result Declaration', route: '/qc-performance', verified: true },
                    { label: 'QC Pendency Monitoring', route: '/qc-pendency-monitoring', verified: true },
                    { label: 'Zero Quantity Final Approval Pending', route: '/zero-qty-final-approval-pending', verified: true },
                    { label: 'Courier Delivered Agency- Receipt Pending at HO-QC', route: '/courier-delivered-agency-receipt-pending-ho-qc', verified: true },
                    { label: 'Lab Result Uploaded - Final QC Approval Pending', route: '/lab-result-uploaded-final-qc-approval-pending', verified: true },
                    // { label: 'QC Pendency Monitoring Details ', route: '/qc-batches-report-summary' },
                    { label: 'Courier', route: '/qc-courier', verified: true },
                    { label: 'Lab', route: '/qc-lab-monitoring', verified: true },
                    { label: 'Warehouse', route: '/qc-warehouse-monitoring', verified: true },
                    { label: 'QC Final Approval Pending', route: '/qc-final-approval-pending', verified: true },
                    { label: 'QC Lab performance ', route: '/qclab' },
                    // { label: 'Pendency within CGMSC (Not Send to Lab)', route: '/cgmsc-qc-pending-status' },
                    // { label: 'QC Pendency Stage wise (Summary)', route: '/qcsample-stage-monitoring' },
                    // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Pending HO)', route: '/wh-ho-qc-sample-transit-courier-pending-ho' },
                    // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Lab)', route: '/wh-ho-qc-sample-transit-courier-lab' },
                    // { label: 'Batch Decision Pending – Zero Quantity Receipts', route: '/batch-decision-pending-zero-qty-receipts' },
                  ]
                },
                { label: 'Executive Supply Chain', route: '/ExecutiveSupplyChain' },
                { label: 'Tender/RC Position', route: '/rcpoplanning' },
                { label: 'Consumption Based PO Planning', route: '/consumption-based-po-planning' },
                { label: 'Tender Status', route: '/oracle-dashboard' },

                // { label: 'Tender Management', route: '/tender-management' },
                // { label: 'Inventory Management', route: '/inventory-management' },
                // { label: 'PO Planning', route: '/po-planning-oracle' },
                // { label: 'Current Stock', route: '/CurrentStockOracle' },
                // { label: 'Payment Status Dashboard', route: '/PaymentStatusDashboard' },




                { label: 'Inward Analytics & Insights', route: '/inward-analytics-and-insights' },
                { label: 'Warehouse Indent Pending Activity ', route: '/warehouse-indent-pending-activity-monitoring' },
                { label: 'Warehouse Issuance Activity ', route: '/warehouse-issuance-activity-monitoring' },

                { label: 'Supplier Compliance and Grievance', route: '/supplier-compliance-and-grievance' },



                // { label: 'Pipeline Supplies ', route: '/PipelineSuppliesOracle'},
                // { label: 'ABCVEDSDE Analysis', route: '/ABCVEDSDEAnalysisOracle'},
                // { label: 'QC Analysis', route: '/QCAnalysisOracle'},
                { label: 'Facility Information', route: '/FacilityInformationOracle' },
              ]
            },
            // {
            //   label: 'Power Bi Dashboard',
            //   route: '',   // 👈 empty string or '/welcome' as placeholder
            //   submenu: [
            //     { label: 'Tender Status', route: '/oracle-dashboard' },
            //     { label: 'PO Planning', route: '/po-planning-oracle' },
            //     { label: 'Near Expiry', route: '/Near-Expiry-Oracle'},
            //     { label: 'Pipeline Supplies ', route: '/PipelineSuppliesOracle'},
            //     { label: 'ABCVEDSDE Analysis', route: '/ABCVEDSDEAnalysisOracle'},
            //     { label: 'QC Analysis', route: '/QCAnalysisOracle'},
            //     { label: 'Facility Information', route: '/FacilityInformationOracle'},
            //   ]
            // },
            { label: 'Dashboard', route: '/welcome' },
            { label: 'Payments Pending', route: '/FitUnFit' },

            { label: 'Payment Approvals', route: '/PayementApprovals' },

            { label: 'Analysis', route: '/analysis' },
            // { label: 'Attendance', route: '/attendance-dash' },
            // { label: 'Conversation Hod ', route: '/conversationHodCgmsc' },
            { label: 'Tender Status', route: '/tender-status' },
            { label: 'QC Insights ', route: '/qc-dashboard' },
            { label: 'Hold Batch History', route: '/holdbatchhistory' },
            { label: 'Finance', route: '/finance-dash' },
            { label: 'Supplier Pending Payments', route: '/supplier-pending' },
            { label: 'DHS Dashboard', route: '/dhsdash' },
            { label: 'CME Dashboard', route: '/cmedash' },
            { label: 'CME Lifting Status', route: '/cme-lifting-dash' },
            { label: 'Warehouse Wise', route: '/w-wise' },
            { label: 'Non Supply', route: '/nonsupply' },
            { label: 'Med. Coll/Hospital Indent vs Issuance/NOC', route: '/institute-wise-issuance' },
            { label: 'Noc', route: '/dmefacnoc' },


            // {
            //   label: 'Health Facilities Coverage',
            //   route:  '/FacCoverage',
            //   submenu: [
            //     { label: 'District Details', route:  '/districtDetails' },
            //     { label: 'Facility Details', route:  '/facilityDetails' }
            //   ]
            // },
            { label: 'EMD Drugs/Consumables', route: '/emd' },
            { label: 'Health Facilities Coverage', route: '/FacCoverage' },
            { label: 'Warehouse Information', route: '/WarehouseInfo' },
            { label: 'Warehouse Stock Abstract', route: '/whStockAbstract' },
            { label: 'Warehouse Stock Details', route: '/stockDetails' },
            { label: 'Field Stock', route: '/field-stock' },
            { label: 'Warehouse Stock-out %', route: '/StockoutSummary' },
            { label: 'Warehouse Indent Pending', route: '/IndentPendingWHdash' },
            { label: 'Seasonal Drugs', route: '/SeasonDrugs' },
            { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
            { label: 'Growth in Distribution', route: '/distribution' },
            { label: 'Consumption Pattern', route: '/consumption-pattern' },
            { label: 'Near Expiry', route: '/nearExpiry' },
            { label: 'Delivery', route: '/Devlivery' },

            // { label: 'QC Courier', route:  '/QcPendings' },
            // { label: 'QC-Lab Issues', route:  '/qc-dash' },
            { label: 'Quality Control', route: '/qc-dashboard' },
            {
              label: 'Quality Control Track',
              submenu: [
                { label: 'QC Courier', route: '/QcPendings' },
                { label: 'QC-Lab Issues', route: '/qc-dash' },
              ],
              route: '/welcome',
            },


















            { label: 'IWH Pendings', route: '/iwhPending' },
            { label: 'NOC', route: '/noc' },
            { label: 'ANPR Report ', route: '/vehicleTracking' },
            { label: 'WH Wise Stock Out', route: '/WHWiseStockOut' },
            // {label:'Quality Controll'

            // },
            // Menu=Quality Controll
            {
              label: 'Time-Based Analysis',

              submenu: [
                {
                  label: 'Door Delivery App Uses',
                  route: '/DropAppWarehousePerformance',
                },
                {
                  label: 'Time Taken By Supplier',
                  route: '/timetakenBySupplier',
                },
                { label: 'Paid Time Taken', route: '/PaidTimeTaken' },
                { label: 'QC Time Taken', route: '/QcTimeTaken' },


                // { label: 'Facility Details', route:  '/facilityDetails' }
              ],
              route: '/welcome',
            },

            // { label: 'In-Transit Issues', route:  '/intransitIssues' },
          ],
          EquipmentReagent: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/eqp-dash' },
            { label: 'RCDetail', route: '/Rcdetail' },
            { label: 'Complaints', route: '/complaints' },
            { label: 'Supply/Installation Status', route: '/dispatchPending' },
            { label: 'Orders', route: '/dhs' },
            { label: 'Reagent Issue', route: '/ReagentIssue' },
            { label: 'Opening Balance Report', route: '/OpeningBalanceRpo' },
          ],
          Infrastructure: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/infra-dash' },
            { label: 'Fund Release Management', route: '/FundReleaseManagement', verified: true },
            { label: 'Bills Pending for Payment', route: '/FitUnFitinfra', verified: true },
            { label: 'Bills Payment Released', route: '/PaidBills' },
            // { label: 'Home', route: 'InfrastructureHome' },
            // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // { label: 'SearchingWork', route: 'SearchingWork' },
            // { label: 'District Progress', route: 'District Progress' },
            // { label: 'DivisionProgress', route: 'DivisionProgress' },
            { label: 'Search Work', route: '/SearchingWork' },

            { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
            { label: 'Live Running Works Monitoring Map', route: '/RunningWorkMap' },

            { label: 'Running Works Abstract', route: '/RunningWorksReports' },
            { label: 'Running Works Timeline', route: '/RunningWork' },

            { label: 'Progress on Scheme', route: '/SchemeWiseDetails' },
            { label: 'Administrative Sanction', route: '/AdministrativeSanction' },

            { label: 'Live Tender', route: '/LiveTender' },
            { label: ' Evaluation', route: '/TenderEvaluation' },
            { label: 'To be Tender', route: '/ToBeTender' },

            { label: 'Work Order', route: '/WorkOrder' },

            { label: 'Land Issues', route: '/LandIssue' },
            { label: 'Technical Sanction', route: '/TechnicalSanction' },
            // { label: 'District-Progress Monitoring', route: 'DashProgressIstCount' },
            { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
            // { label: 'District Progress Monitoring', route: 'District Progress' },
            { label: 'Handover', route: '/Handover' },

            { label: 'Engineer-Works', route: '/EngineerWorks' },
            { label: 'Payment', route: '/PriceEvaluation' },

            // { label: 'Payment', route: 'Payment' },

            // { label: 'RCDetail', route:  '/Rcdetail' },
            // { label: 'Complaints', route:  '/complaints' },
            // { label: 'Pending', route:  '/dispatchPending' },
            // { label: 'Orders', route:  '/dhs' },
            // { label: 'Reagent Issue', route:  '/ReagentIssue' },
          ],
          Admin: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/admin-dash' },
            // { label: 'Attendance', route: '/attendance-dash' },


          ],

          // HR:[
          //   { label: 'Home', route: '/home' },
          //   { label: 'Dashboard', route: '/admin-dash' },
          //   { label: 'Attendance', route: '/attendance-dash' },

          // ]


        },
      },
      Chairman: {
        categories: {
          DrugsConsumables: [
            { label: 'Home', route: '/home' },
            { label: 'Executive Supply Chain', route: '/ExecutiveSupplyChain', verified: true },
            { label: 'Tender/RC Position', route: '/rcpoplanning', verified: true },
            {
              label: 'Current Stock',
              route: '',
              submenu: [
                { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle', verified: true },
              ]
            },
            {
              label: 'Purchase',
              route: '',
              submenu: [
                { label: 'Consumption Based PO Planning', route: '/consumption-based-po-planning' },
                { label: 'Upcoming PO Supply', route: '/pipeline-supply', verified: true },
                { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
              ]
            },
            {
              label: 'Inward',
              route: '',
              submenu: [
                { label: 'Inward Analytics & Insights', route: '/inward-analytics-and-insights', verified: true },
              ]
            },
            {
              label: 'QC',
              route: '',
              submenu: [
                { label: 'Current Sample Status & TAT Monitoring', route: '/current-sample-status-tatmonitoring', verified: true },
                { label: 'QC Sample Empaneled Labs & In-Transit Pendency', route: '/qcsample-status-lab-received-under-transit', verified: true },
                { label: 'Final Result Declaration-Awaiting', route: '/final-result-awaitingafter-empaneled-lab-result', verified: true },
                { label: 'Empaneled Lab Performance', route: '/qcsample-tracking-under-empanelled-lab', verified: true },
                { label: 'QC Final Result Declaration', route: '/qc-performance', verified: true },
                { label: 'QC Pendency Monitoring', route: '/qc-pendency-monitoring', verified: true },
                { label: 'Zero Quantity Final Approval Pending', route: '/zero-qty-final-approval-pending', verified: true },
                { label: 'Courier Delivered Agency- Receipt Pending at HO-QC', route: '/courier-delivered-agency-receipt-pending-ho-qc', verified: true },
                { label: 'Lab Result Uploaded - Final QC Approval Pending', route: '/lab-result-uploaded-final-qc-approval-pending', verified: true },
                // { label: 'QC Pendency Monitoring Details ', route: '/qc-batches-report-summary' },
                { label: 'QC Lab performance', route: '/qclab' },
                // { label: 'Pendency within CGMSC (Not Send to Lab)', route: '/cgmsc-qc-pending-status' },
                // { label: 'QC Pendency Stage wise (Summary)', route: '/qcsample-stage-monitoring' },
                // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Pending HO)', route: '/wh-ho-qc-sample-transit-courier-pending-ho' },
                // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Lab)', route: '/wh-ho-qc-sample-transit-courier-lab' },
                // { label: 'Batch Decision Pending – Zero Quantity Receipts', route: '/batch-decision-pending-zero-qty-receipts' },
                { label: 'Courier', route: '/qc-courier', verified: true },
                { label: 'Lab', route: '/qc-lab-monitoring', verified: true },
                { label: 'Warehouse', route: '/qc-warehouse-monitoring', verified: true },
                { label: 'QC Final Approval Pending', route: '/qc-final-approval-pending', verified: true },
              ]
            },
            {
              label: 'Logistics',
              route: '',
              submenu: [
                { label: 'Near Expiry', route: '/Near-Expiry-Oracle', verified: true },
                {
                  label: 'Near Expiry Vs. Utilization Analytics ( Next 6 Months)',
                  route: '',
                  submenu: [
                    { label: 'Near Expiry Drugs', route: '/near-expiry-drugs', verified: true },
                    { label: 'Near Expiry Consumables', route: '/near-expiry-consumables', verified: true },
                    { label: 'Near Expiry Ayush Drugs', route: '/near-expiry-ayush-drugs', verified: true },
                    { label: 'Near Expiry Reagents', route: '/near-expiry-reagents', verified: true }
                  ]
                },
                { label: 'Expired Items', route: '/Expired-Items-Oracle' },
                { label: 'Inter Warehouse Alert Planning', route: '/interwarehousealertplanning' },
                { label: 'Facility & Warehouse Stock Availability Status', route: '/dhsfacility-stock', verified: true },
                { label: 'Stock Out & Stock Availability in Warehouse', route: '/stock-ou-and-stock-availability-in-warehouse', verified: true },
                { label: 'Item wise Stock', route: '/item-wise-stock', verified: true },
                { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
                { label: 'AAM Stock Status', route: '/aam-stock-status', verified: true },
                { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring', verified: true },
                { label: 'AAM Facility Indent', route: '/aamfacilityindent', verified: true },
                { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position', verified: true },
                { label: 'Facility Annual Indent Vs. Issuance & Stocks', route: '/fac-ai-vs-issuance-stocks', verified: true },
                { label: 'Medical College Hospital NOC Analytics', route: '/medical-college-hospital-noc-analytics', verified: true },
                { label: 'Warehouse Indent Pending Activity ', route: '/warehouse-indent-pending-activity-monitoring', verified: true },

              ]
            },
            {
              label: 'Distribution',
              route: '',
              submenu: [
                { label: 'Growth in Distribution', route: '/distribution', verified: true },
                { label: 'Consumption Pattern', route: '/consumption-pattern' },
                { label: 'CME Lifting Status', route: '/cme-lifting-dash' },
                { label: 'Med. Coll/Hospital Indent vs Issuance/NOC', route: '/institute-wise-issuance' },
              ]
            },
            {
              label: 'Finance',
              route: '',
              submenu: [
                { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle', verified: true },
                { label: 'PO File Status Insights (Technical)', route: '/pofile-status-insights-technical', verified: true },
                { label: 'Security Deposit Pending Monitoring', route: '/securitydepositpendingmonitoring-oracle', verified: true },
                { label: 'Security Deposit Released Monitoring', route: '/securitydepositreleasedmonitoring-oracle', verified: true },
                { label: 'EMD Monitoring & Insights (FY 2021–Present)', route: '/EMDMonitoringAndInsights', verified: true },
                { label: 'SD Acknowledgement Insights', route: '/sdacknowledgement-insights', verified: true },
                { label: 'Supplier Pending Payments', route: '/supplier-pending', verified: true },
                { label: 'Fund Received Status', route: '/finance-dash' },
              ]
            },
            {
              label: 'Monitoring Report',
              route: '',
              submenu: [
                { label: 'Supplier Compliance and Grievance', route: '/supplier-compliance-and-grievance', verified: true },
                { label: 'Warehouse Issuance Activity ', route: '/warehouse-issuance-activity-monitoring', verified: true },
                { label: 'Facility Information', route: '/FacilityInformationOracle' },
              ]
            },
            {
              label: 'Time-Based Analysis',
              submenu: [
                { label: 'Door Delivery App Uses', route: '/DropAppWarehousePerformance' },
                { label: 'Time Taken By Supplier', route: '/timetakenBySupplier' },
                { label: 'Paid Time Taken', route: '/PaidTimeTaken' },
                { label: 'QC Time Taken', route: '/QcTimeTaken' },
              ],
              route: '/welcome',
            },
          ],
          EquipmentReagent: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/eqp-dash' },
            { label: 'RCDetail', route: '/Rcdetail' },
            { label: 'Complaints', route: '/complaints' },
            { label: 'Supply/Installation Status', route: '/dispatchPending' },
            { label: 'Orders', route: '/dhs' },
            { label: 'Reagent Issue', route: '/ReagentIssue' },
          ],
          Infrastructure: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/infra-dash' },
            { label: 'Fund Release Management', route: '/FundReleaseManagement', verified: true },
            { label: 'Bills Pending for Payment', route: '/FitUnFitinfra', verified: true },
            { label: 'Bills Payment Released', route: '/PaidBills', verified: true },
            { label: 'Search Work', route: '/SearchingWork' },
            { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
            { label: 'Running Works Abstract', route: '/RunningWorksReports', verified: true },
             { label: 'Live Running Works Monitoring Map', route: '/RunningWorkMap' },
            { label: 'Running Works Timeline', route: '/RunningWork' },
            { label: 'Progress on Scheme', route: '/SchemeWiseDetails' },
            { label: 'Administrative Sanction', route: '/AdministrativeSanction' },
            { label: 'Live Tender', route: '/LiveTender' },
            { label: ' Evaluation', route: '/TenderEvaluation' },
            { label: 'To be Tender', route: '/ToBeTender' },
            { label: 'Work Order', route: '/WorkOrder' },
            { label: 'Land Issues', route: '/LandIssue' },
            { label: 'Technical Sanction', route: '/TechnicalSanction' },
            { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
            { label: 'Handover', route: '/Handover' },
            { label: 'Engineer-Works', route: '/EngineerWorks' },
            { label: 'Payment', route: '/PriceEvaluation' },
          ],
          Admin: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/admin-dash' },
          ],
        },
      },
      SSO: {
        items: [
          // { label: 'Home', route: '/home' },
          { label: 'Dashboard', route: '/welcome' },
          { label: 'Tender/RC Position', route: '/rcpoplanning' },
          { label: 'Tender Status', route: '/oracle-dashboard' },
          { label: 'Near Expiry', route: '/Near-Expiry-Oracle' },
          { label: 'Pipeline Supplies ', route: '/PipelineSuppliesOracle' },
          { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
          {
            label: 'QC',
            route: '',
            submenu: [
              // { label: 'QC Pendency Monitoring Details ', route: '/qc-batches-report-summary' },
              { label: 'QC Sample Status and Tracking Insights', route: '/qc-sample-status-and-tracking-insights' },
              { label: 'QC Sample Status Lab Received Under Transit', route: '/qcsample-status-lab-received-under-transit' },
              { label: 'Final Result Awaiting after Empaneled Lab Result', route: '/final-result-awaitingafter-empaneled-lab-result' },
              // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Pending HO)', route: '/wh-ho-qc-sample-transit-courier-pending-ho' },
              // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Lab)', route: '/wh-ho-qc-sample-transit-courier-lab' },
              // { label: 'Batch Decision Pending – Zero Quantity Receipts', route: '/batch-decision-pending-zero-qty-receipts' },
            ]
          },
          { label: 'Supplier Compliance and Grievance', route: '/supplier-compliance-and-grievance' },
          { label: 'Facility Information', route: '/FacilityInformationOracle' },
          { label: 'DHS Dashboard', route: '/dhsdash' },
          { label: 'CME Dashboard', route: '/cmedash' },
          { label: 'Med. Coll/Hospital Indent vs Issuance/NOC', route: '/institute-wise-issuance' },
          { label: 'Health Facilities Coverage', route: '/FacCoverage' },
          { label: 'Warehouse Information', route: '/WarehouseInfo' },
          { label: 'Warehouse Stock Abstract', route: '/whStockAbstract' },
          { label: 'Warehouse Stock Details', route: '/stockDetails' },
          { label: 'Field Stock', route: '/field-stock' },
          { label: 'Warehouse Stock-out %', route: '/StockoutSummary' },
          // { label: 'Warehouse Indent Pending', route: '/IndentPendingWHdash' },
          { label: 'Seasonal Drugs', route: '/SeasonDrugs' },
          { label: 'Near Expiry', route: '/nearExpiry' },
        ],
      },
      'Logi Cell': {
        items: [


          { label: 'Home', route: '/home' },
          { label: 'Dashboard', route: '/welcome' },

          { label: 'DHS Dashboard', route: '/dhsdash' },
          { label: 'CME Dashboard', route: '/cmedash' },
          { label: 'Med. Coll/Hospital Indent vs Issuance/NOC', route: '/institute-wise-issuance' },

          { label: 'Health Facilities Coverage', route: '/FacCoverage' },
          { label: 'Warehouse Information', route: '/WarehouseInfo' },
          { label: 'Warehouse Stock Abstract', route: '/whStockAbstract' },
          { label: 'Warehouse Stock Details', route: '/stockDetails' },
          { label: 'Field Stock', route: '/field-stock' },
          { label: 'Warehouse Stock-out %', route: '/StockoutSummary' },
          { label: 'Warehouse Indent Pending', route: '/IndentPendingWHdash' },
          { label: 'Seasonal Drugs', route: '/SeasonDrugs' },
          // { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
          // { label: 'Growth in Distribution', route: '/distribution' },
          { label: 'Near Expiry', route: '/nearExpiry' },
          // { label: 'Devlivery', route: '/Devlivery' },
          // { label: 'Quality Control', route: '/qc-dashboard' },
          // {
          //   label: 'Quality Control Track',
          //   submenu: [
          //     { label: 'QC Courier', route: '/QcPendings' },
          //     { label: 'QC-Lab Issues', route: '/qc-dash' },
          //   ],
          //   route: '/welcome',
          // },

          { label: 'IWH Pendings', route: '/iwhPending' },
          // { label: 'NOC', route: '/noc' },
          // { label: 'ANPR Report ', route: '/vehicleTracking' },
          // {
          //   label: 'Time-Based Analysis',

          //   submenu: [
          //     {
          //       label: 'Door Delivery App Uses',
          //       route: '/DropAppWarehousePerformance',
          //     },
          //     {
          //       label: 'Time Taken By Supplier',
          //       route: '/timetakenBySupplier',
          //     },
          //     { label: 'Paid Time Taken', route: '/PaidTimeTaken' },
          //     { label: 'QC Time Taken', route: '/QcTimeTaken' },
          //   ],
          //   route: '/welcome',
          // },
        ],
      },

      MDGMT: {


        items: [
          { label: 'Home', route: '/home' },
          { label: 'Dashboard', route: '/eqp-dash' },
          { label: 'RCDetail', route: '/Rcdetail' },
          { label: 'Complaints', route: '/complaints' },
          { label: 'Supply/Installation Status', route: '/dispatchPending' },
          { label: 'Orders', route: '/dhs' },
          { label: 'Reagent Issue', route: '/ReagentIssue' },
        ]


      },
      TPOBME: {


        items: [
          { label: 'Home', route: '/home' },
          { label: 'Dashboard', route: '/eqp-dash' },
          { label: 'RCDetail', route: '/Rcdetail' },
          { label: 'Complaints', route: '/complaints' },
          { label: 'Supply/Installation Status', route: '/dispatchPending' },
          { label: 'Orders', route: '/dhs' },
          { label: 'Reagent Issue', route: '/ReagentIssue' },
        ]


      },

      Collector: {
        categories: {
          DrugsConsumables: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/card' },
            { label: 'Facilities Coverage', route: '/FacCoverage' },
            // { label: 'Warehouse Information', route: '/WarehouseInfo' },
            { label: 'CGMSC Supplies', route: '/cgmsc-supplies' },
            { label: 'Stock Details', route: '/stockDetails' },
            { label: 'District DHS Stock', route: '/DistDHSStock' },
            { label: 'Facility Wise Stock', route: '/FacilityWiseStock' },
            { label: 'DdlItemWiseInHandQty', route: '/DdlItemWiseInHandQty' },
            { label: 'Indent Delivery Entry', route: '/Devlivery' },

            { label: 'Growth in Distribution', route: '/HODYearWiseIssuance' },
            { label: 'Warehouse Indent Pending', route: '/IndentPendingWHdash' },
            { label: 'Seasonal Drugs', route: '/SeasonDrugs' },
          ],
          EquipmentReagent: [{ label: 'Home', route: '/home' }],
          Infrastructure: [
            // // { label: 'Home', route: 'InfrastructureHome' },
            // // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // // { label: 'SearchingWork', route: 'SearchingWork' },
            // // { label: 'District Progress', route: 'District Progress' },
            // // { label: 'DivisionProgress', route: 'DivisionProgress' },
            // { label: 'Search Work', route: 'SearchingWork' },
            // { label: 'Work Abstract ', route: 'InfrastructureHome' },
            // { label: 'Live Tender', route: 'LiveTender' },

            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            // { label: 'Division Progress Monitoring', route: 'DivisionProgress' },
            // // { label: 'District Progress Monitoring', route: 'District Progress' },
            // { label: 'Work Order', route: 'WorkOrder' },
            // { label: 'Land Issue', route: 'LandIssue' },

            // { label: 'Handover', route: 'Handover' },
            // { label: 'Engineer-Works', route: 'EngineerWorks' },
            // { label: 'Technical Sanction', route: 'TechnicalSanction' },

            { label: 'Verticals', route: '/home' },
            // { label: 'Home', route: 'InfrastructureHome' },
            // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // { label: 'SearchingWork', route: 'SearchingWork' },
            // { label: 'District Progress', route: 'District Progress' },
            // { label: 'DivisionProgress', route: 'DivisionProgress' },
            { label: 'Search Work', route: '/SearchingWork' },
            { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
            { label: 'Running Works Abstract', route: '/RunningWorksReports' },
            { label: 'Running Works Timeline', route: '/RunningWork' },
            // { label: 'Live Tender', route: '/LiveTender' },
            // { label: 'Evaluation', route: '/TenderEvaluation' },
            // { label: 'To be Tender', route: '/ToBeTender' },

            { label: 'Work Order', route: '/WorkOrder' },


            { label: 'Land Issues', route: '/LandIssue' },
            // { label: 'Technical Sanction', route: '/TechnicalSanction' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
            // { label: 'District Progress Monitoring', route: 'District Progress' },
            { label: 'Handover', route: 'Handover' },
            // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
            // { label: 'Engineer-Works', route: '/EngineerWorks' },
            // { label: 'Payment', route: 'PriceEvaluation' },
          ],
        },
      },
      DHS: {
        categories: {
          DrugsConsumables: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/dhsdash' },

            {
              label: 'Analytics Report',
              route: '',   // 👈 empty string or '/welcome' as placeholder
              submenu: [
                // { label: 'DHS Stock Availability & Monitoring', route: '/dhs-stock-availability-monitoring' },
                // { label: 'DHS Batch Stock Monitoring', route: '/dhs-batch-stock-monitoring' },
                { label: 'Facility & Warehouse Stock Availability Status', route: '/dhsfacility-stock' },
                { label: 'Health Facility Batch wise Stock', route: '/facility-stock-status' },
                { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
                { label: 'AAM Near Expiry Monitoring', route: '/aam-near-expiry-monitoring' },
                { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring' },
                { label: 'AAM Facility Performance', route: '/aam-facility-performance' },
                { label: 'AAM Facility Indent', route: '/aamfacilityindent' },
                // { label: 'AAM Facility Indent', route: '/aam-facility-indent' },
                { label: 'AAM Facility Current Stock', route: '/aam-facility-current-stock' },
                { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position' },
                { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
                // { label: 'Expired Items', route: '/Expired-Items-Oracle' },
                // { label: 'Inter Warehouse Alert Planning', route: '/interwarehousealertplanning' },
                // { label: 'Near Expiry', route: '/Near-Expiry-Oracle' },
                // { label: 'Pipeline Status', route: '/PipelineStatusOracle' },
                // { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
                // { label: 'Supplier Pipeline vs Stock Position', route: '/supplierpipelinevsstockposition-oracle' },
                // {
                //   label: 'Finance',
                //   route: '',
                //   submenu: [
                //     { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
                //     { label: 'Security Deposit Pending Monitoring', route: '/securitydepositpendingmonitoring-oracle' },
                //     { label: 'Security Deposit Released Monitoring', route: '/securitydepositreleasedmonitoring-oracle' },
                //     { label: 'EMD Monitoring & Insights (FY 2021–Present)', route: '/EMDMonitoringAndInsights' },
                //     { label: 'SD Acknowledgement Insights', route: '/sdacknowledgement-insights' },
                //   ]
                // },
                // {
                //   label: 'QC',
                //   route: '',
                //   submenu: [
                //     { label: 'QC Lab performance', route: '/qclab' },
                //     { label: 'Pendency Lab and Courier Monitoring', route: '/qcsample-status-lab-received-under-transit' },
                //     { label: 'Final Result Awaiting (HO- QC Pendency)', route: '/final-result-awaitingafter-empaneled-lab-result' },
                //     { label: 'Pendency within CGMSC (Not Send to Lab)', route: '/cgmsc-qc-pending-status' },
                //     { label: 'QC Performance (Final result upload)', route: '/qc-performance' },
                //           {label: 'QC Pendency Stage wise (Summary)', route: '/qcsample-stage-monitoring' },
                //   ]
                // },
                // { label: 'Executive Supply Chain', route: '/ExecutiveSupplyChain' },
                // { label: 'Tender/RC Position', route: '/rcpoplanning' },
                // { label: 'Consumption Based PO Planning', route: '/consumption-based-po-planning' },
                // { label: 'Tender Status', route: '/oracle-dashboard' },
                // { label: 'Inward Analytics & Insights', route: '/inward-analytics-and-insights' },
                // { label: 'Warehouse Indent Pending Activity ', route: '/warehouse-indent-pending-activity-monitoring' },
                // { label: 'Warehouse Issuance Activity ', route: '/warehouse-issuance-activity-monitoring' },
                // { label: 'Supplier Compliance and Grievance', route: '/supplier-compliance-and-grievance' },
                // { label: 'Facility Information', route: '/FacilityInformationOracle' },
              ]
            },


            { label: 'Finance', route: '/finance-dash' },
            { label: 'Health Facilities Coverage', route: '/FacCoverage' },
            { label: 'Warehouse Information', route: '/WarehouseInfo' },
            // { label: 'Stock Abstract', route: '/whStockAbstract' },
            { label: 'DHS Seasonal Drugs', route: '/SeasonDrugs' },
            { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
            { label: 'Growth in Distribution', route: '/distribution' },
            { label: 'Demand vs Supply', route: '/EdlNonEdlIssuePercentSummary' },

            { label: 'DHS Supplied %', route: '/IssuedPerWise' },
            // {
            //   label: 'DHS Stock Availablity %',
            //   route: '/StockSummaryBalanceIndent',
            // },
            { label: 'WH Indent Pending', route: '/IndentPendingWHdash' },
            // { label: 'Warehouse Stock-out %', route: '/StockoutSummary' },

            { label: 'Near Expiry', route: '/nearExpiry' },
            { label: 'NOC', route: '/noc' },
            { label: 'District EDL Counts', route: '/DistrictWiseStk' },
            { label: 'DdlItemWiseInHandQty', route: '/DdlItemWiseInHandQty' },
            { label: 'Stock Position', route: '/DistFACwiseStockPostionNew' },
            {
              label: 'Time-Based Analysis',

              submenu: [
                {
                  label: 'Time Taken By Supplier',
                  route: '/timetakenBySupplier',
                },
                { label: 'Paid Time Taken', route: '/PaidTimeTaken' },
                { label: 'QC Time Taken', route: '/QcTimeTaken' },
                // { label: 'Facility Details', route:  '/facilityDetails' }
              ],
              route: '/',
            },
          ],
          EquipmentReagent: [{ label: 'Home', route: '/home' }],
          Infrastructure: [
            { label: 'Verticals', route: '/home' },
            // { label: 'Home', route: 'InfrastructureHome' },
            // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // { label: 'SearchingWork', route: 'SearchingWork' },
            // { label: 'District Progress', route: 'District Progress' },
            // { label: 'DivisionProgress', route: 'DivisionProgress' },
            { label: 'Search Work', route: '/SearchingWork' },

            { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
            { label: 'Running Works Abstract', route: '/RunningWorksReports' },
            { label: 'Running Works Timeline', route: '/RunningWork' },
            { label: 'Administrative Sanction', route: '/AdministrativeSanction' },


            { label: 'Live Tender', route: '/LiveTender' },
            { label: 'Evaluation', route: '/TenderEvaluation' },
            { label: 'To be Tender', route: '/ToBeTender' },

            { label: 'Work Order', route: '/WorkOrder' },


            { label: 'Land Issues', route: '/LandIssue' },
            { label: 'Technical Sanction', route: '/TechnicalSanction' },
            // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
            // { label: 'District Progress Monitoring', route: 'District Progress' },
            { label: 'Handover', route: 'Handover' },

            { label: 'Engineer-Works', route: '/EngineerWorks' },
            { label: 'Payment', route: '/PriceEvaluation' },

            // // { label: 'Home', route: 'InfrastructureHome' },
            // // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // // { label: 'SearchingWork', route: 'SearchingWork' },
            // // { label: 'District Progress', route: 'District Progress' },
            // // { label: 'DivisionProgress', route: 'DivisionProgress' }
            // { label: 'Search Work', route: 'SearchingWork' },
            // { label: 'Work Abstract', route: 'InfrastructureHome' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            // { label: 'Division Progress Monitoring', route: 'DivisionProgress' },
            // // { label: 'District Progress Monitoring', route: 'District Progress' },
            // { label: 'Work Order', route: 'WorkOrder' },
            // { label: 'Land Issue', route: 'LandIssue' },
            // { label: 'Live Tender', route: 'LiveTender' },

            // { label: 'Handover', route: 'Handover' },
            // { label: 'Engineer-Works', route: 'EngineerWorks' },
            // { label: 'Technical Sanction', route: 'TechnicalSanction' },
          ],
        },
      },
      'DHS STORE': {
        categories: {
          DrugsConsumables: [
            { label: 'Home', route: '/home' },
            // { label: 'Dashboard', route: '/dhsdash' },


            {
              label: 'Analytics Report',
              route: '',   // 👈 empty string or '/welcome' as placeholder
              submenu: [
                // { label: 'Facility Stock Status', route: '/facility-stock-status' },
                // { label: 'DHS Stock Availability & Monitoring', route: '/dhs-stock-availability-monitoring' },
                // { label: 'DHS Batch Stock Monitoring', route: '/dhs-batch-stock-monitoring' },

                { label: 'Facility & Warehouse Stock Availability Status', route: '/dhsfacility-stock' },
                { label: 'Health Facility Batch wise Stock', route: '/facility-stock-status' },
                { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
                { label: 'Near Expiry', route: '/Near-Expiry-Oracle' },
                { label: 'AAM Near Expiry Monitoring', route: '/aam-near-expiry-monitoring' },
                { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring' },
                { label: 'AAM Facility Performance', route: '/aam-facility-performance' },
                { label: 'AAM Facility Indent', route: '/aamfacilityindent' },
                // { label: 'AAM Facility Indent', route: '/aam-facility-indent' },
                { label: 'AAM Facility Current Stock', route: '/aam-facility-current-stock' },
                { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position' },
                { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
                { label: 'Pipeline Status', route: '/PipelineStatusOracle' },
                { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
                { label: 'Item wise Stock', route: '/item-wise-stock' },
                { label: 'Stock Out & Stock Availability in Warehouse', route: '/stock-ou-and-stock-availability-in-warehouse' },
                { label: 'Warehouse Issuance Activity ', route: '/warehouse-issuance-activity-monitoring' },
                { label: 'Tender/RC Position', route: '/rcpoplanning' },
                { label: 'Delivery Performance Insights', route: '/delivery-performance-insights-oracle' },

                // { label: 'Expired Items', route: '/Expired-Items-Oracle' },

                // { label: 'Inter Warehouse Alert Planning', route: '/interwarehousealertplanning' },
                // { label: 'Near Expiry', route: '/Near-Expiry-Oracle' },
                // { label: 'Pipeline Status', route: '/PipelineStatusOracle' },
                // { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
                // { label: 'Supplier Pipeline vs Stock Position', route: '/supplierpipelinevsstockposition-oracle' },
                // {
                //   label: 'Finance',
                //   route: '',
                //   submenu: [
                //     { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
                //     { label: 'Security Deposit Pending Monitoring', route: '/securitydepositpendingmonitoring-oracle' },
                //     { label: 'Security Deposit Released Monitoring', route: '/securitydepositreleasedmonitoring-oracle' },
                //     { label: 'EMD Monitoring & Insights (FY 2021–Present)', route: '/EMDMonitoringAndInsights' },
                //     { label: 'SD Acknowledgement Insights', route: '/sdacknowledgement-insights' },
                //   ]
                // },
                // {
                //   label: 'QC',
                //   route: '',
                //   submenu: [
                //     { label: 'QC Lab performance', route: '/qclab' },
                //     { label: 'Pendency Lab and Courier Monitoring', route: '/qcsample-status-lab-received-under-transit' },
                //     { label: 'Final Result Awaiting (HO- QC Pendency)', route: '/final-result-awaitingafter-empaneled-lab-result' },
                //     { label: 'Pendency within CGMSC (Not Send to Lab)', route: '/cgmsc-qc-pending-status' },
                //     { label: 'QC Performance (Final result upload)', route: '/qc-performance' },
                //           {label: 'QC Pendency Stage wise (Summary)', route: '/qcsample-stage-monitoring' },
                //   ]
                // },
                // { label: 'Executive Supply Chain', route: '/ExecutiveSupplyChain' },
                // { label: 'Tender/RC Position', route: '/rcpoplanning' },
                // { label: 'Consumption Based PO Planning', route: '/consumption-based-po-planning' },
                // { label: 'Tender Status', route: '/oracle-dashboard' },
                // { label: 'Inward Analytics & Insights', route: '/inward-analytics-and-insights' },
                // { label: 'Warehouse Indent Pending Activity ', route: '/warehouse-indent-pending-activity-monitoring' },
                // { label: 'Warehouse Issuance Activity ', route: '/warehouse-issuance-activity-monitoring' },
                // { label: 'Supplier Compliance and Grievance', route: '/supplier-compliance-and-grievance' },
                // { label: 'Facility Information', route: '/FacilityInformationOracle' },
              ]
            },


            { label: 'Finance', route: '/finance-dash' },
            { label: 'Health Facilities Coverage', route: '/FacCoverage' },
            { label: 'Warehouse Information', route: '/WarehouseInfo' },
            // { label: 'Stock Abstract', route: '/whStockAbstract' },
            { label: 'DHS Seasonal Drugs', route: '/SeasonDrugs' },
            { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
            { label: 'Growth in Distribution', route: '/distribution' },
            { label: 'Demand vs Supply', route: '/EdlNonEdlIssuePercentSummary' },
            // { label: 'Issue Per Wise Per Click', route:  '/IssuePerWisePerClick' },
            { label: 'DHS Supplied %', route: '/IssuedPerWise' },
            // {
            //   label: 'DHS Stock Availablity %',
            //   route: '/StockSummaryBalanceIndent',
            // },
            { label: 'WH Indent Pending', route: '/IndentPendingWHdash' },
            // { label: 'Warehouse Stock-out %', route: '/StockoutSummary' },

            { label: 'Near Expiry', route: '/nearExpiry' },

            { label: 'District EDL Counts', route: '/DistrictWiseStk' },
            { label: 'DdlItemWiseInHandQty', route: '/DdlItemWiseInHandQty' },
            { label: 'Stock Position', route: '/DistFACwiseStockPostionNew' },
            { label: 'NOC', route: '/noc' },

            {
              label: 'Time-Based Analysis',

              submenu: [
                {
                  label: 'Time Taken By Supplier',
                  route: '/timetakenBySupplier',
                },
                { label: 'Paid Time Taken', route: '/PaidTimeTaken' },
                { label: 'QC Time Taken', route: '/QcTimeTaken' },
                // { label: 'Facility Details', route:  '/facilityDetails' }
              ],
              route: '/',
            },
          ],
          EquipmentReagent: [{ label: 'Home', route: '/home' }],
          Infrastructure: [
            { label: 'Verticals', route: '/home' },
            { label: 'Search Work', route: '/SearchingWork' },

            { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
            { label: 'Running Works Abstract', route: '/RunningWorksReports' },
            { label: 'Running Works Timeline', route: '/RunningWork' },
            { label: 'Administrative Sanction', route: '/AdministrativeSanction' },


            { label: 'Live Tender', route: '/LiveTender' },
            { label: 'Evaluation', route: '/TenderEvaluation' },
            { label: 'To be Tender', route: '/ToBeTender' },

            { label: 'Work Order', route: '/WorkOrder' },


            { label: 'Land Issues', route: '/LandIssue' },
            { label: 'Technical Sanction', route: '/TechnicalSanction' },
            // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
            // { label: 'District Progress Monitoring', route: 'District Progress' },
            { label: 'Handover', route: 'Handover' },

            { label: 'Engineer-Works', route: '/EngineerWorks' },
            { label: 'Payment', route: '/PriceEvaluation' },
          ],
        },
      },
      CME: {
        categories: {
          DrugsConsumables: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/cmedash' },
            { label: 'Tender Status', route: '/tender-status-cme' },
            { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },

            { label: 'Finance', route: '/finance-dash' },
            { label: 'Med. Coll/Hospital Indent vs Issuance/NOC', route: '/institute-wise-issuance' },
            // { label: 'CGMSC Institute wise Issuance', route: '/cgmsc-supplies' },

            { label: 'Stock Details', route: '/stockDetails' },

            { label: 'Growth in Distribution', route: '/distribution' },

            { label: 'CGMSC TAT For Payment', route: '/PaidTimeTaken' },
            { label: 'QC Time Taken', route: '/QcTimeTaken' },


          ],
          EquipmentReagent: [{ label: 'Home', route: '/home' }],
          Infrastructure: [
            { label: 'Verticals', route: '/home' },
            // { label: 'Home', route: 'InfrastructureHome' },
            // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // { label: 'SearchingWork', route: 'SearchingWork' },
            // { label: 'District Progress', route: 'District Progress' },
            // { label: 'DivisionProgress', route: 'DivisionProgress' },
            { label: 'Search Work', route: '/SearchingWork' },

            { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
            { label: 'Running Works Abstract', route: '/RunningWorksReports' },
            { label: 'Running Works Timeline', route: '/RunningWork' },
            { label: 'Administrative Sanction', route: '/AdministrativeSanction' },



            { label: 'Live Tender', route: '/LiveTender' },
            { label: 'Evaluation', route: '/TenderEvaluation' },
            { label: 'To be Tender', route: '/ToBeTender' },

            { label: 'Work Order', route: '/WorkOrder' },


            { label: 'Land Issues', route: '/LandIssue' },
            { label: 'Technical Sanction', route: '/TechnicalSanction' },
            // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
            // { label: 'District Progress Monitoring', route: 'District Progress' },
            { label: 'Handover', route: 'Handover' },

            { label: 'Engineer-Works', route: '/EngineerWorks' },
            { label: 'Payment', route: '/PriceEvaluation' },

            // // { label: 'Home', route: 'InfrastructureHome' },
            // // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // // { label: 'SearchingWork', route: 'SearchingWork' },
            // // { label: 'District Progress', route: 'District Progress' },
            // // { label: 'DivisionProgress', route: 'DivisionProgress' },
            // { label: 'Search Work', route: 'SearchingWork' },
            // { label: 'Work Abstract', route: 'InfrastructureHome' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            // { label: 'Division Progress Monitoring', route: 'DivisionProgress' },
            // // { label: 'District Progress Monitoring', route: 'District Progress' },
            // { label: 'Work Order', route: 'WorkOrder' },
            // { label: 'Land Issue', route: 'LandIssue' },
            // { label: 'Live Tender', route: 'LiveTender' },

            // { label: 'Handover', route: 'Handover' },
            // { label: 'Engineer-Works', route: 'EngineerWorks' },
            // { label: 'Technical Sanction', route: 'TechnicalSanction' },
          ],
        },
      },
      DME1: {
        categories: {
          DrugsConsumables: [
            { label: 'Home', route: '/home' },
            { label: 'Dashboard', route: '/cmedash' },
            { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
            { label: 'Finance', route: '/finance-dash' },

            { label: 'Stock Details', route: '/stockDetails' },

            { label: 'Growth in Distribution', route: '/distribution' },
          ],
          EquipmentReagent: [{ label: 'Home', route: '/home' }],
          Infrastructure: [
            { label: 'Verticals', route: '/home' },
            // { label: 'Home', route: 'InfrastructureHome' },
            // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // { label: 'SearchingWork', route: 'SearchingWork' },
            // { label: 'District Progress', route: 'District Progress' },
            // { label: 'DivisionProgress', route: 'DivisionProgress' },
            { label: 'Search Work', route: '/SearchingWork' },

            { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
            { label: 'Administrative Sanction', route: '/AdministrativeSanction' },



            { label: 'Live Tender', route: '/LiveTender' },
            { label: 'Evaluation', route: '/TenderEvaluation' },
            { label: 'To be Tender', route: '/ToBeTender' },

            { label: 'Work Order', route: '/WorkOrder' },
            { label: 'Running Works', route: '/RunningWork' },
            { label: 'Running Works Value Reports', route: '/RunningWorksReports' },

            { label: 'Land Issues', route: '/LandIssue' },
            { label: 'Technical Sanction', route: '/TechnicalSanction' },
            // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
            // { label: 'District Progress Monitoring', route: 'District Progress' },
            { label: 'Handover', route: 'Handover' },

            { label: 'Engineer-Works', route: '/EngineerWorks' },
            { label: 'Payment', route: '/PriceEvaluation' },

            // // { label: 'Home', route: 'InfrastructureHome' },
            // // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
            // // { label: 'SearchingWork', route: 'SearchingWork' },
            // // { label: 'District Progress', route: 'District Progress' },
            // // { label: 'DivisionProgress', route: 'DivisionProgress' },
            // { label: 'Search Work', route: 'SearchingWork' },
            // { label: 'Work Abstract', route: 'InfrastructureHome' },
            // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
            // { label: 'Division Progress Monitoring', route: 'DivisionProgress' },
            // // { label: 'District Progress Monitoring', route: 'District Progress' },
            // { label: 'Work Order', route: 'WorkOrder' },
            // { label: 'Land Issue', route: 'LandIssue' },
            // { label: 'Live Tender', route: 'LiveTender' },

            // { label: 'Handover', route: 'Handover' },
            // { label: 'Engineer-Works', route: 'EngineerWorks' },
            // { label: 'Technical Sanction', route: 'TechnicalSanction' },
          ],
        },
      },

      HR: {

        items: [
          { label: 'Home', route: '/home' },
          { label: 'Dashboard', route: '/admin-dash' },
          // { label: 'Attendance', route: '/attendance-dash' },

        ]
      },

      SUBE: {

        items: [
          { label: 'Home', route: '/home' },
          { label: 'Contract Apply Details', route: '/ContractApplyDetails'},
          
          // { label: 'Attendance', route: '/attendance-dash' },

        ]
      },
      AE: {

        items: [
          { label: 'Home', route: '/home' },
          { label: 'Contract Apply Details', route: '/ContractApplyDetails'},
          
          // { label: 'Attendance', route: '/attendance-dash' },

        ]
      },

      QC: {
        items: [
          { label: 'Home', route: '/home' },
          { label: 'QC Pendency Monitoring', route: '/qc-pendency-monitoring', verified: true },
          { label: 'Current Sample Status & TAT Monitoring', route: '/current-sample-status-tatmonitoring', verified: true },
          { label: 'QC Sample Empaneled Labs & In-Transit Pendency', route: '/qcsample-status-lab-received-under-transit', verified: true },
          { label: 'Final Result Declaration-Awaiting', route: '/final-result-awaitingafter-empaneled-lab-result', verified: true },
          { label: 'Empaneled Lab Performance', route: '/qcsample-tracking-under-empanelled-lab', verified: true },
          { label: 'QC Final Result Declaration', route: '/qc-performance', verified: true },
          { label: 'Zero Quantity Final Approval Pending', route: '/zero-qty-final-approval-pending', verified: true },
          { label: 'Courier Delivered Agency- Receipt Pending at HO-QC', route: '/courier-delivered-agency-receipt-pending-ho-qc', verified: true },
          { label: 'Lab Result Uploaded - Final QC Approval Pending', route: '/lab-result-uploaded-final-qc-approval-pending', verified: true },
          { label: 'Courier', route: '/qc-courier', verified: true },
          { label: 'Lab', route: '/qc-lab-monitoring', verified: true },
          { label: 'Warehouse', route: '/qc-warehouse-monitoring', verified: true },
          { label: 'QC Final Approval Pending', route: '/qc-final-approval-pending', verified: true },
          { label: 'QC Insights ', route: '/qc-dashboard' },
          { label: 'Hold Batch History', route: '/holdbatchhistory' },
          { label: 'Stock Details', route: '/stockDetails' },
          { label: 'QC Courier', route: '/QcPendings' },
          { label: 'QC-Lab Issues', route: '/qc-dash' },
          { label: 'QC Sample Status and Tracking Insights', route: '/qc-sample-status-and-tracking-insights' },
          { label: 'QC Lab performance', route: '/qclab' },
        ],
      },
      QC2: {
        items: [
          { label: 'Home', route: '/home' },
          { label: 'QC Pendency Monitoring', route: '/qc-pendency-monitoring', verified: true },
          { label: 'Current Sample Status & TAT Monitoring', route: '/current-sample-status-tatmonitoring', verified: true },
          { label: 'QC Sample Empaneled Labs & In-Transit Pendency', route: '/qcsample-status-lab-received-under-transit', verified: true },
          { label: 'Final Result Declaration-Awaiting', route: '/final-result-awaitingafter-empaneled-lab-result', verified: true },
          { label: 'Empaneled Lab Performance', route: '/qcsample-tracking-under-empanelled-lab', verified: true },
          { label: 'QC Final Result Declaration', route: '/qc-performance', verified: true },
          { label: 'Zero Quantity Final Approval Pending', route: '/zero-qty-final-approval-pending', verified: true },
          { label: 'Courier Delivered Agency- Receipt Pending at HO-QC', route: '/courier-delivered-agency-receipt-pending-ho-qc', verified: true },
          { label: 'Lab Result Uploaded - Final QC Approval Pending', route: '/lab-result-uploaded-final-qc-approval-pending', verified: true },
          { label: 'Courier', route: '/qc-courier', verified: true },
          { label: 'Lab', route: '/qc-lab-monitoring', verified: true },
          { label: 'Warehouse', route: '/qc-warehouse-monitoring', verified: true },
          { label: 'QC Final Approval Pending', route: '/qc-final-approval-pending', verified: true },
          { label: 'QC Insights ', route: '/qc-dashboard' },
          { label: 'Hold Batch History', route: '/holdbatchhistory' },
          { label: 'Stock Details', route: '/stockDetails' },
          { label: 'QC Courier', route: '/QcPendings' },
          { label: 'QC-Lab Issues', route: '/qc-dash' },
          { label: 'QC Sample Status and Tracking Insights', route: '/qc-sample-status-and-tracking-insights' },
          { label: 'QC Lab performance', route: '/qclab' },
        ],
      },

      Tenders: {
        items: [
          { label: 'Home', route: '/home' },
          { label: 'Tender Status', route: '/tender-status' },
          { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
          { label: 'Equipment Dashboard', route: '/eqp-dash' },
          { label: 'RCDetail', route: '/Rcdetail' },
          { label: 'IWH Pendings', route: '/iwhPending' },
        ]
      },

      'GM Finance': {
        items: [
            
          { label: 'Home', route: '/home' },
          { label: 'Payment Approvals', route: '/PayementApprovals' },
          { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
          { label: 'Fund Release Management', route: '/FundReleaseManagement', verified: true },
          { label: 'Bills Pending for Payment', route: '/FitUnFitinfra', verified: true },
          { label: 'Executive Supply Chain', route: '/ExecutiveSupplyChain' },

          { label: 'Finance', route: '/finance-dash' },
          { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
          { label: 'Growth in Distribution', route: '/distribution' },
          { label: 'Payment', route: '/PriceEvaluation' },
          { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
          { label: 'PO File Status Insights (Technical)', route: '/pofile-status-insights-technical' },
          { label: 'Security Deposit Pending Monitoring', route: '/securitydepositpendingmonitoring-oracle' },
          { label: 'Security Deposit Released Monitoring', route: '/securitydepositreleasedmonitoring-oracle' },
          { label: 'EMD Monitoring & Insights (FY 2021–Present)', route: '/EMDMonitoringAndInsights' },

        ],
      },
      'DMFin': {
        items: [
           {
                  label: 'Finance',
                  route: '',
                  submenu: [
                    { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
                    { label: 'PO File Status Insights (Technical)', route: '/pofile-status-insights-technical' },
                    { label: 'Security Deposit Pending Monitoring', route: '/securitydepositpendingmonitoring-oracle' },
                    { label: 'Security Deposit Released Monitoring', route: '/securitydepositreleasedmonitoring-oracle' },
                    { label: 'EMD Monitoring & Insights (FY 2021–Present)', route: '/EMDMonitoringAndInsights' },
                    { label: 'SD Acknowledgement Insights', route: '/sdacknowledgement-insights' },
                  ]
                },
          { label: 'Home', route: '/home' },
          { label: 'Payment Approvals', route: '/PayementApprovals' },
          { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
          { label: 'Finance', route: '/finance-dash' },
          { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
          { label: 'Bills Pending for Payment', route: '/FitUnFitinfra', verified: true },
          { label: 'Growth in Distribution', route: '/distribution' },
          { label: 'Payment', route: '/PriceEvaluation' },
          { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
          { label: 'PO File Status Insights (Technical)', route: '/pofile-status-insights-technical' },

        ],
      },

      "DM PO": {


        items: [
          { label: 'Home', route: '/welcome' },
          { label: 'QC Insights ', route: '/qc-dashboard' },
          { label: 'Finance', route: '/finance-dash' },

          // {
          //   label: 'Health Facilities Coverage',
          //   route:  '/FacCoverage',
          //   submenu: [
          //     { label: 'District Details', route:  '/districtDetails' },
          //     { label: 'Facility Details', route:  '/facilityDetails' }
          //   ]
          // },
          { label: 'EMD Drugs/Consumables', route: '/emd' },
          { label: 'Health Facilities Coverage', route: '/FacCoverage' },
          { label: 'Warehouse Information', route: '/WarehouseInfo' },
          { label: 'Warehouse Stock Abstract', route: '/whStockAbstract' },
          { label: 'Warehouse Stock Details', route: '/stockDetails' },
          { label: 'Field Stock', route: '/field-stock' },
          { label: 'Warehouse Stock-out %', route: '/StockoutSummary' },
          { label: 'Warehouse Indent Pending', route: '/IndentPendingWHdash' },
          { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
          { label: 'Seasonal Drugs', route: '/SeasonDrugs' },
          { label: 'Growth In Procurment', route: '/GrowthInProcurmentTab' },
          { label: 'Growth in Distribution', route: '/distribution' },
          { label: 'Near Expiry', route: '/nearExpiry' },
          { label: 'Devlivery', route: '/Devlivery' },

          // { label: 'QC Courier', route:  '/QcPendings' },
          // { label: 'QC-Lab Issues', route:  '/qc-dash' },
          { label: 'Quality Control', route: '/qc-dashboard' },
          {
            label: 'Quality Control Track',
            submenu: [
              { label: 'QC Courier', route: '/QcPendings' },
              { label: 'QC-Lab Issues', route: '/qc-dash' },
            ],
            route: '/welcome',
          },

          { label: 'IWH Pendings', route: '/iwhPending' },
          { label: 'NOC', route: '/noc' },
          { label: 'ANPR Report ', route: '/vehicleTracking' },

          // {label:'Quality Controll'

          // },
          // Menu=Quality Controll
          {
            label: 'Time-Based Analysis',

            submenu: [
              {
                label: 'Door Delivery App Uses',
                route: '/DropAppWarehousePerformance',
              },
              {
                label: 'Time Taken By Supplier',
                route: '/timetakenBySupplier',
              },
              { label: 'Paid Time Taken', route: '/PaidTimeTaken' },
              { label: 'QC Time Taken', route: '/QcTimeTaken' },

              // { label: 'Facility Details', route:  '/facilityDetails' }
            ],
            route: '/welcome',
          },

          // { label: 'In-Transit Issues', route:  '/intransitIssues' },
        ],


      },
      Public: {
        items: [
          { label: 'Dashboard', route: '/public-view1' }, // Internal route (keeps routerLink)
          { label: 'CGMSC Warehouse Wise Stock', route: 'https://dpdmis.in/DPDMISStock/GernalReport/warehouse.aspx' },
          // { label: 'CGMSC Warehouse Wise Stock', route: 'href:https://dpdmis.in/DPDMISStock/GernalReport/warehouse.aspx' },
          // { label: 'Delivery Acknowledgement', route: '/DevliveryPublic' },
          { label: 'Health Facilities Coverage', route: '/FacCoveragePublic' },
          { label: 'Transport Vehicle Monitoring', route: 'https://dpdmis.in/gmapnew.aspx' },
          { label: 'CGMSC Total Stock', route: 'https://dpdmis.in/DPDMISStock/StockIssue/TotalStock1CGMSCL.aspx' },
          { label: 'CGMSC Warehouse Stock', route: 'https://dpdmis.in/DPDMISStock/Reports/RptWarehouseStockCGMSCL.aspx' },
          // { label: 'CGMSC Warehouse Stock', route: 'CgmscWarehouseStockPublic' },

          { label: 'CGMSC Item Wise Stock', route: 'https://dpdmis.in/DPDMISStock/Reports/DrugWisewarehousesrptCGMSCL.aspx' },
          { label: 'Item Wise Issuance', route: 'https://dpdmis.in/DPDMISStock/FacilityIssue/Cgmsc_Facility_Issue_Summary.aspx' },
          { label: 'Rate Contract Info', route: 'https://dpdmis.in/DPDMISStock/GernalReport/RC_reprot.aspx' },
          { label: 'Warehouse Information', route: '/WarehouseInfoPublic' },
          // { label: 'Search Works', route: '/SearchingWork' },
          // { label: 'Works Abstract', route: '/InfrastructureHome' },
          // { label: 'Running Work', route: '/RunningWork' },
          // { label: 'Handovers', route: 'Handover' },
          // { label: 'Monitoring with Geographic Coordinates', route: 'DivisionProgress' },
        ],
      },
      Infrastructure_Public: {
        items: [
          // { label: 'Work Abstract', route: '/InfrastructureHomes' },
          // {path:'Infrastructure-Public-View',component:InfrastructurePublicViewComponent},
          { label: 'Work Abstract', route: '/Infrastructure-Public-View' },
          { label: 'Search Work', route: '/SearchingWorks' },
          { label: 'Running Works', route: '/RunningWorks' },
          { label: 'Handover', route: '/Handovers' },
          // { label: 'Land Issues', route: '/LandIssues' },
          { label: 'Geo Location based Work Progress', route: '/DivisionsProgress' },
          // { label: 'Monitoring with Geographic Coordinate', route: '/DivisionsProgress' },
        ],
      }

      ,




      SE: {
        items: [
          // { label: 'Verticals', route: '/home' },
          // { label: 'Home', route: 'InfrastructureHome' },
          // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
          // { label: 'SearchingWork', route: 'SearchingWork' },
          // { label: 'District Progress', route: 'District Progress' },
          // { label: 'DivisionProgress', route: 'DivisionProgress' },
          { label: 'Dashboard', route: '/welcome' },
          { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
          { label: 'Payments Pending', route: '/FitUnFit' },
          { label: 'Fund Release Management', route: '/FundReleaseManagement', verified: true },
          { label: 'Bills Pending for Payment', route: '/FitUnFitinfra' },
          { label: 'Bills Payment Released', route: '/PaidBills' },

          { label: 'Search Work', route: '/SearchingWork' },
          { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
           { label: 'Live Running Works Monitoring Map', route: '/RunningWorkMap' },
          { label: 'Running Works Abstract', route: '/RunningWorksReports' },
          { label: 'Running Works Timeline', route: '/RunningWork' },
          { label: 'Administrative Sanction', route: '/AdministrativeSanction' },

          { label: 'Live Tender', route: '/LiveTender' },
          { label: 'Evaluation', route: '/TenderEvaluation' },
          { label: 'To be Tender', route: '/ToBeTender' },

          { label: 'Work Order', route: '/WorkOrder' },


          { label: 'Land Issues', route: '/LandIssue' },
          { label: 'Technical Sanction', route: '/TechnicalSanction' },
          // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
          // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
          { label: 'Monitoring with Geographic Coordinate', route: '/DivisionProgress' },
          // { label: 'District Progress Monitoring', route: 'District Progress' },
          { label: 'Handover Insights', route: '/Handover' },
          // { label: 'Handover Insights', route: 'Handover' },


          { label: 'Engineer Work Tracker', route: '/EngineerWorks' },
          { label: 'Payment Tracker', route: '/PriceEvaluation' },
          { label: 'Complains Report', route: '/ComplainsReport' },
          // // { label: 'Verticals', route: 'home' },
          // // { label: 'Home', route: 'InfrastructureHome' },
          // // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
          // // { label: 'SearchingWork', route: 'SearchingWork' },
          // // { label: 'District Progress', route: 'District Progress' },
          // // { label: 'DivisionProgress', route: 'DivisionProgress' },
          // { label: 'Search Work', route: 'SearchingWork' },
          // { label: 'Work Abstract', route: 'InfrastructureHome' },
          // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
          // { label: 'Division Progress Monitoring', route: 'DivisionProgress' },
          // // { label: 'District Progress Monitoring', route: 'District Progress' },
          // { label: 'Work Order', route: 'WorkOrder' },
          // { label: 'Land Issue', route: 'LandIssue' },
          // { label: 'Live Tender', route: 'LiveTender' },
          // { label: 'Handover', route: 'Handover' },
          // { label: 'Engineer-Works', route: 'EngineerWorks' },
          // { label: 'Technical Sanction', route: 'TechnicalSanction' },
          // LiveTenderComponent
        ],
      },
      HO_Infra: {
        items: [
          // { label: 'Verticals', route: '/home' },
          // { label: 'Home', route: 'InfrastructureHome' },
          // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
          // { label: 'SearchingWork', route: 'SearchingWork' },
          // { label: 'District Progress', route: 'District Progress' },
          // { label: 'DivisionProgress', route: 'DivisionProgress' },
          { label: 'Dashboard', route: '/welcome' },
          { label: 'Fund Release Management', route: '/FundReleaseManagement', verified: true },
          { label: 'Bills Pending for Payment', route: '/FitUnFitinfra' },
          { label: 'Bills Payment Released', route: '/PaidBills' },
          { label: 'Search Work', route: '/SearchingWork' },
          { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
           { label: 'Live Running Works Monitoring Map', route: '/RunningWorkMap' },
          { label: 'Running Works Abstract', route: '/RunningWorksReports' },
          { label: 'Running Works Timeline', route: '/RunningWork' },
          { label: 'Administrative Sanction', route: '/AdministrativeSanction' },

          { label: 'Live Tender', route: '/LiveTender' },
          { label: 'Evaluation', route: '/TenderEvaluation' },
          { label: 'To be Tender', route: '/ToBeTender' },

          { label: 'Work Order', route: '/WorkOrder' },


          { label: 'Land Issues', route: '/LandIssue' },
          { label: 'Technical Sanction', route: '/TechnicalSanction' },
          // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
          // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
          { label: 'Monitoring with Geographic Coordinate', route: '/DivisionProgress' },
          // { label: 'District Progress Monitoring', route: 'District Progress' },
          { label: 'Handover Insights', route: '/Handover' },
          // { label: 'Handover Insights', route: 'Handover' },


          { label: 'Engineer Work Tracker', route: '/EngineerWorks' },
          // { label: 'Payment Tracker', route: '/PriceEvaluation' },

          // // { label: 'Verticals', route: 'home' },
          // // { label: 'Home', route: 'InfrastructureHome' },
          // // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
          // // { label: 'SearchingWork', route: 'SearchingWork' },
          // // { label: 'District Progress', route: 'District Progress' },
          // // { label: 'DivisionProgress', route: 'DivisionProgress' },
          // { label: 'Search Work', route: 'SearchingWork' },
          // { label: 'Work Abstract', route: 'InfrastructureHome' },
          // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
          // { label: 'Division Progress Monitoring', route: 'DivisionProgress' },
          // // { label: 'District Progress Monitoring', route: 'District Progress' },
          // { label: 'Work Order', route: 'WorkOrder' },
          // { label: 'Land Issue', route: 'LandIssue' },
          // { label: 'Live Tender', route: 'LiveTender' },
          // { label: 'Handover', route: 'Handover' },
          // { label: 'Engineer-Works', route: 'EngineerWorks' },
          // { label: 'Technical Sanction', route: 'TechnicalSanction' },
          // LiveTenderComponent
        ],
      },




      Warehouse: {
        items: [
          { label: 'Home', route: '/home' },
          { label: 'Warehouse Indent Pending', route: '/IndentPendingWHdash' },
          { label: 'Stock Details', route: '/stockDetails' },
          // { label: 'welcome', route:  '/home' },
          { label: ' Delivery Acknowledgement', route: '/Devlivery' },
          { label: 'QC Courier', route: '/QcPendings' },
          { label: 'Warehouse Stock-out %', route: '/StockoutSummary' },
          { label: 'Near Expiry', route: '/nearExpiry' },

          // { label: 'Health Facilities Coverage', route:  '/FacCoverage' },
          // { label: 'Warehouse Information', route:  '/WarehouseInfo' },
          { label: 'Vehicle Check in/out', route: '/vehicleTracking' },
          { label: 'In-Transit Issues', route: '/intransitIssues' },
          // { label: 'DHS Seasonal Drugs', route:  '/SeasonDrugs' },
        ],
      },

      // Collector: {
      //   items: [
      //     { label: 'Home', route:  '/home' },
      //     { label: 'Dashboard', route:  '/card' },
      //     { label: 'Health Facilities Coverage', route:  '/FacCoverage' },
      //       { label: 'Warehouse Information', route:  '/WarehouseInfo' },
      //     { label: 'Growth in Distribution', route:  '/distribution' },
      //     { label: 'HODYearWiseIssuance', route:  '/HODYearWiseIssuance' },

      //   ],
      // },
      Division: {
        items: [
          // { label: 'Verticals', route: '/home' },
          { label: 'Home', route: 'InfrastructureHome' },
          // { label: 'DashProgressIstCount', route: 'DashProgressIstCount' },
          // { label: 'SearchingWork', route: 'SearchingWork' },
          // { label: 'District Progress', route: 'District Progress' },
          // { label: 'DivisionProgress', route: 'DivisionProgress' },
          { label: 'Fund Release Management', route: '/FundReleaseManagement', verified: true },
          { label: 'Bills Pending for Payment', route: '/FitUnFitinfra' },
          { label: 'Bills Payment Released', route: '/PaidBills' },
          { label: 'Search Work', route: '/SearchingWork' },
          { label: 'Work Abstract', route: '/InfrastructureHome', verified: true },
           { label: 'Live Running Works Monitoring Map', route: '/RunningWorkMap' },
          { label: 'Running Works Abstract', route: '/RunningWorksReports' },
          { label: 'Running Works Timeline', route: '/RunningWork' },
          { label: 'Administrative Sanction', route: '/AdministrativeSanction' },
          { label: 'Live Tender', route: '/LiveTender' },
          { label: 'Evaluation', route: '/TenderEvaluation' },
          // { label: 'Price Evaluation', route: 'PriceEvaluation' },
          { label: 'To be Tender', route: '/ToBeTender' },

          { label: 'Work Order', route: '/WorkOrder' },



          { label: 'Land Issues', route: '/LandIssue' },
          { label: 'Technical Sanction', route: '/TechnicalSanction' },
          // { label: 'Scheme-Wise Details', route: '/SchemeWiseDetails' },
          // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
          { label: 'Monitoring with Geographic Coordinate', route: 'DivisionProgress' },
          // { label: 'District Progress Monitoring', route: 'District Progress' },
          { label: 'Handover', route: 'Handover' },

          { label: 'Engineer Work Tracker', route: '/EngineerWorks' },
          { label: 'Complaint Types in Hospital Building Construction', route: '/Complaint-Types-Hospital-Building-Con' },
          { label: 'Complains Report', route: '/ComplainsReport' },
          // { label: 'Payment', route: '/PriceEvaluation' },

          // // { label: 'Home', route:  '/InfrastructureHome' },
          // // { label: 'DashProgressIstCount', route:  '/DashProgressIstCount' },
          // // { label: 'SearchingWork', route:  '/SearchingWork' },
          // // { label: 'District Progress', route:  '/District Progress' },
          // // { label: 'DivisionProgress', route:  '/DivisionProgress' },

          // { label: 'Search Work', route: 'SearchingWork' },
          // { label: 'Work Abstract', route: 'InfrastructureHome' },
          // { label: 'District Progress Monitoring', route: 'DashProgressIstCount' },
          // { label: 'Division Progress Monitoring', route: 'DivisionProgress' },
          // // { label: 'District Progress Monitoring', route: 'District Progress' },
          // { label: 'Work Order', route: 'WorkOrder' },
          // { label: 'Land Issue', route: 'LandIssue' },
          // { label: 'Live Tender', route: 'LiveTender' },

          // { label: 'Handover', route: 'Handover' },
          // { label: 'Engineer-Works', route: 'EngineerWorks' },
          // { label: 'Technical Sanction Pending', route: 'TechnicalSanction' },
        ],
      },
      'Ayushman Arogya Mandir AAM': {
        items: [
          { label: 'Dashboard', route: '/welcome' },
          { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring' },
          { label: 'AAM Stock Status', route: '/aam-stock-status' },
          { label: 'AAM Near Expiry Monitoring', route: '/aam-near-expiry-monitoring' },
          { label: 'AAM Facility Performance', route: '/aam-facility-performance' },
          { label: 'AAM Facility Indent', route: '/aamfacilityindent' },
          // { label: 'AAM Facility Indent', route: '/aam-facility-indent' },
          { label: 'AAM Facility Current Stock', route: '/aam-facility-current-stock' },
          { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position' },
          { label: 'DHS – Non AAM Facilities (Delivery & Receipt Status)', route: '/dhs-non-aam-facilities-delivery-receipt' },
          { label: 'DHS – AAM/SHC Facilities (Delivery & Receipt Status)', route: '/dhs-aam-shc-facilities-delivery-receipt' },
          
          { label: 'Delivery Performance Insights', route: '/delivery-performance-insights-oracle' },
          { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
        ],
      },
    };

  // Store selected category in localStorage to persist across page refreshes
  setSelectedCategory(
    category: 'DrugsConsumables' | 'EquipmentReagent' | 'Infrastructure' | 'Admin'
  ) {
    this.selectedCategory = category;
    localStorage.setItem('selectedCategory', category); // Save category to localStorage
  }

  // Get the stored category from localStorage or memory
  getSelectedCategory():
    | 'DrugsConsumables'
    | 'EquipmentReagent'
    | 'Infrastructure'
    | 'Admin'
    | undefined {
    const storedCategory = localStorage.getItem('selectedCategory') as
      | 'DrugsConsumables'
      | 'EquipmentReagent'
      | 'Infrastructure'
      | 'Admin'
      | null;

    if (storedCategory) {
      this.selectedCategory = storedCategory;
      return this.selectedCategory;
    }

    const roleName = (localStorage.getItem('roleName') || sessionStorage.getItem('roleName') || '').trim();
    if (roleName === 'DHS' || roleName === 'DHS STORE') {
      this.selectedCategory = 'DrugsConsumables';
      return this.selectedCategory;
    }

    this.selectedCategory = undefined;
    return this.selectedCategory;
  }

  isDHSP01User(role?: string): boolean {
    const currentRole = role || localStorage.getItem('roleName') || sessionStorage.getItem('roleName');
    const userid = sessionStorage.getItem('userid') || localStorage.getItem('userid');
    const userEmail =
      sessionStorage.getItem('emailid') ||
      sessionStorage.getItem('authenticatedUser') ||
      localStorage.getItem('userEmail');
    return (
      currentRole === 'DHSP01' ||
      currentRole === 'DHS Program' ||
      userid === '14218' ||
      userEmail === 'bloodcellcg@gmail.com'
    );
  }

  isBloodCellUser(role?: string): boolean {
    return this.isDHSP01User(role);
  }

  getMenuItems(role: string): {
    label: string;
    route: string;
    submenu?: { label: string; route: string; verified?: boolean }[];
    verified?: boolean;
  }[] {
    role = (role || '').trim();
    if (role === 'Ayushman Arogya Mandir AAM' || role === 'AAM') {
      return [
        { label: 'Dashboard', route: '/welcome' },
        { label: 'AAM Stock Status', route: '/aam-stock-status' },
        { label: 'AAM Near Expiry Monitoring', route: '/aam-near-expiry-monitoring' },
        { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring' },
        { label: 'Aam Facility Performance', route: '/aamfacilityperformance' },
        // { label: 'AAM Facility Performance', route: '/aam-facility-performance' },
        { label: 'AAM Facility Indent', route: '/aamfacilityindent' },
        // { label: 'AAM Facility Indent', route: '/aam-facility-indent' },
        { label: 'AAM Facility Current Stock', route: '/aam-facility-current-stock' },
        { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position' },
        
        { label: 'DHS – AAM/SHC Facilities (Delivery & Receipt Status)', route: '/dhs-aam-shc-facilities-delivery-receipt' },
        // { label: 'Delivery Performance Insights', route: '/delivery-performance-insights-oracle'},
        { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
      ];
    }

    if (role === 'DHSP01' || role === 'DHS Program' || this.isDHSP01User(role)) {
      return [
        { label: 'Dashboard', route: '/welcome' },
        { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring' },
        { label: 'AAM Facility Indent', route: '/aamfacilityindent' },
        { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position' },
        { label: 'Facility & Warehouse Stock Availability Status', route: '/dhsfacility-stock' },
        { label: 'Near Expiry', route: '/Near-Expiry-Oracle' },
        { label: 'Pipeline Status', route: '/PipelineStatusOracle' },
        { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
        { label: 'Item wise Stock', route: '/item-wise-stock' },
        { label: 'Stock Out & Stock Availability in Warehouse', route: '/stock-ou-and-stock-availability-in-warehouse' },
        { label: 'NOC', route: '/noc' },
        { label: 'Warehouse Issuance Activity ', route: '/warehouse-issuance-activity-monitoring' },
        { label: 'Tender/RC Position', route: '/rcpoplanning' },
      ];
    }
    if (role === 'Finance Consultant' || role === 'SMIT' || role === 'SM IT') {
      role = 'SEC1';
    }
    const roleMenu = this.menu[role];

    if (!roleMenu) {
      return [];
    }

    const rolesUsingCategories = ['Collector', 'SEC1', 'Finance Consultant', 'Chairman', 'DHS', 'DHS STORE', 'CME', 'DME1', 'SMIT', 'SM IT'];

    if (rolesUsingCategories.includes(role) && roleMenu.categories) {
      const selectedCategory = this.getSelectedCategory();
      const categoryItems =
        (selectedCategory && roleMenu.categories[selectedCategory]) ||
        ((role === 'DHS' || role === 'DHS STORE')
          ? roleMenu.categories['DrugsConsumables']
          : undefined);
      if (categoryItems) {
        return categoryItems.map((item) => ({
          ...item,
          submenu: item.submenu || this.getSubmenu(item.label), // Add submenu dynamically if needed
        }));
      }
      return [];
    }

    return roleMenu.items || [];
  }

  // Example submenu provider (optional)
  getSubmenu(label: string): any[] | undefined {
    const submenus: any = {
      'Time-Based Analysis': [
        { label: 'Time Taken By Supplier', route: '/timetakenBySupplier' },
        { label: 'Payment Time Taken', route: '/PaidTimeTaken' },
        { label: 'QC Time Taken', route: '/QcTimeTaken' },
        {
          label: 'Door Delivery App Uses',
          route: '/DropAppWarehousePerformance',
        },
      ],

      'Quality Control': [
        { label: 'QC Courier', route: '/QcPendings' },
        { label: 'QC-Lab Issues', route: '/qc-dash' },
        { label: 'QC Sample Status Lab Received Under Transit', route: '/qcsample-status-lab-received-under-transit' },
        { label: 'Final Result Awaiting after Empaneled Lab Result', route: '/final-result-awaitingafter-empaneled-lab-result' },

      ],

      // 'Power Bi Dashboard': [
      //   { label: 'Tender-RC Status', route: '/tender-status-pbi' },
      //   { label: 'PO Planning', route: '/po-planning-pbi' }

      // ],
      'Analytics Report': [

        {
          label: 'Logistics',
          route: '',
          submenu: [
            { label: 'Facility Stock Status', route: '/facility-stock-status' },
            { label: 'DHS Stock Availability & Monitoring', route: '/dhs-stock-availability-monitoring' },
            { label: 'DHS Batch Stock Monitoring', route: '/dhs-batch-stock-monitoring' },
            { label: 'DHS Facility Stock', route: '/dhsfacility-stock' },
            { label: 'Expired Items', route: '/Expired-Items-Oracle' },
            { label: 'Inter Warehouse Alert Planning', route: '/interwarehousealertplanning' },
            { label: 'Near Expiry', route: '/Near-Expiry-Oracle' },
            { label: 'Pipeline Status', route: '/PipelineStatusOracle' },
            { label: 'Drugs -Pipeline Status (PO Given)', route: '/DrugPipelineStatusPoGiven', verified: true },
            { label: 'Warehouse Stock', route: '/Warehouse-Stock-Oracle' },
            { label: 'Supplier Pipeline vs Stock Position', route: '/supplierpipelinevsstockposition-oracle' },
            { label: 'AAM Stock Status', route: '/aam-stock-status', verified: true },
            { label: 'AMM Facility Monitoring', route: '/amm-facility-monitoring', verified: true },
            { label: 'AAM Facility Indent', route: '/aamfacilityindent', verified: true },
            { label: 'AAM Facility Stock Position', route: '/aam-facility-stock-position', verified: true },
            { label: 'Facility Annual Indent Vs. Issuance & Stocks', route: '/fac-ai-vs-issuance-stocks', verified: true },
            { label: 'Annual Indent vs Warehouse Stock', route: '/annual-indent-vs-warehouse-stock', verified: true },
            { label: 'DHS – Non AAM Facilities (Delivery & Receipt Status)', route: '/dhs-non-aam-facilities-delivery-receipt', verified: true },
            { label: 'Medical College Hospital NOC Analytics', route: '/medical-college-hospital-noc-analytics', verified: true },
          ]
        },
        {
          label: 'Finance',
          route: '',
          submenu: [
            { label: 'Payment Status Insights (Finance)', route: '/PayementStatusInsightsOracle' },
            { label: 'PO File Status Insights (Technical)', route: '/pofile-status-insights-technical' },
            { label: 'Security Deposit Pending Monitoring', route: '/securitydepositpendingmonitoring-oracle' },
            { label: 'Security Deposit Released Monitoring', route: '/securitydepositreleasedmonitoring-oracle' },
            { label: 'EMD Monitoring & Insights (FY 2021–Present)', route: '/EMDMonitoringAndInsights' },
            { label: 'SD Acknowledgement Insights', route: '/sdacknowledgement-insights' },
          ]
        },
        {
          label: 'QC',
          route: '',
          submenu: [
            { label: 'Current Sample Status & TAT Monitoring', route: '/current-sample-status-tatmonitoring', verified: true },
            { label: 'QC Sample Empaneled Labs & In-Transit Pendency', route: '/qcsample-status-lab-received-under-transit', verified: true },
            { label: 'Final Result Declaration-Awaiting', route: '/final-result-awaitingafter-empaneled-lab-result', verified: true },
            { label: 'Empaneled Lab Performance', route: '/qcsample-tracking-under-empanelled-lab', verified: true },
            { label: 'QC Final Result Declaration', route: '/qc-performance', verified: true },
            // { label: 'QC Pendency Monitoring Details ', route: '/qc-batches-report-summary' },
            { label: 'QC Lab performance', route: '/qclab' },
            // { label: 'Pendency within CGMSC (Not Send to Lab)', route: '/cgmsc-qc-pending-status' },
            // { label: 'QC Sample Stage Monitoring(Summary)', route: '/qcsample-stage-monitoring' },
            // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Pending HO)', route: '/wh-ho-qc-sample-transit-courier-pending-ho' },
            // { label: 'Warehouse to Head Office QC Sample Transit Monitoring (Courier Lab)', route: '/wh-ho-qc-sample-transit-courier-lab' },
            // { label: 'Batch Decision Pending – Zero Quantity Receipts', route: '/batch-decision-pending-zero-qty-receipts' },
          ]
        },
        { label: 'Executive Supply Chain', route: '/ExecutiveSupplyChain' },
        { label: 'Tender/RC Position', route: '/rcpoplanning' },
        { label: 'Consumption Based PO Planning', route: '/consumption-based-po-planning' },
        // { label: 'Consumption Based PO Planning', route: '/consumption-based-po-planning' },
        { label: 'Tender Status', route: '/oracle-dashboard' },
        // { label: 'Tender Management', route: '/tender-management' },
        // { label: 'Inventory Management', route: '/inventory-management' },
        // { label: 'PO Planning', route: '/po-planning-oracle' },
        // { label: 'Payment Status Dashboard', route: '/PaymentStatusDashboard' },

        // { label: 'Pipeline Supplies ', route: '/PipelineSuppliesOracle'},
        // { label: 'Current Stock', route: '/CurrentStockOracle' },
        // { label: 'ABCVEDSDE Analysis', route: '/ABCVEDSDEAnalysisOracle'},
        // { label: 'QC Analysis', route: '/QCAnalysisOracle'},
        { label: 'Inward Analytics & Insights', route: '/inward-analytics-and-insights' },
        { label: 'Warehouse Indent Pending Activity ', route: '/warehouse-indent-pending-activity-monitoring' },
        { label: 'Warehouse Issuance Activity ', route: '/warehouse-issuance-activity-monitoring' },

        { label: 'Supplier Compliance and Grievance', route: '/supplier-compliance-and-grievance' },


        { label: 'Facility Information', route: '/FacilityInformationOracle' },

      ],
    };
    return submenus[label];
  }



}
