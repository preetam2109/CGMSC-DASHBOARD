import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { HardcodedAuthenticationService } from 'src/app/service/authentication/hardcoded-authentication.service';
import { ToastrService } from 'ngx-toastr';
import { BasicAuthenticationService } from 'src/app/service/authentication/basic-authentication.service';
import { WarehouseInfo } from 'src/app/Model/WarehouseInfo';
import { GoogleMap, MapInfoWindow, MapMarker } from '@angular/google-maps';
import { ApiService } from 'src/app/service/api.service';
import { DelvieryDash } from 'src/app/Model/DelvieryDash';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { InsertUserLoginLogmodal } from 'src/app/Model/DashLoginDDL';
import { Location } from '@angular/common';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';

declare var google: any;
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit, AfterViewInit {
  onButtonClick(arg0: string) {
    throw new Error('Method not implemented.');
  }
  @ViewChild('itemDetailsModal') itemDetailsModal: any;

  @ViewChild('captchaInput') captchaInput: ElementRef | undefined;  // Reference to CAPTCHA input
  @ViewChild(GoogleMap)
contractorid:any;
  macAddress: any = '00:00:00:00:00:00'; // Placeholder

  googleMap: GoogleMap = new GoogleMap;  // Access Google Map instance
  warehouseid: any;
  warehousePwd: any;
  cgmsclUserId: any;
  cgmsclPwd: any;
  adminDropdownList: any = [];
  programDropdownList: any = [];
  cgmsclDropdownList: any = [];
  InfraStructureDropdownList: any = [];
  ContractorList: any = [];
  wHDropdownList: any = [];
  captcha: string = '';
  isPasswordVisible: boolean = false;
  // captchaInput:any;
  InsertUserLoginLogData: InsertUserLoginLogmodal = new InsertUserLoginLogmodal();
  ipAddress: string = '';
  browserInfo: any;
  otp: any = '';
  username: any;
  emailid: any;
  pwd: string = '';

  password: any;
  email: any
  id: any
  siMobile: any
  userid: any
  roleid: any
  rolename: any
  firstname: any
  errorMessage = "Invalid Credential";
  invalidLogin = false;
  showFullText = false;
  dialogRef: any
  private approle: any | null = null;
  // hospitalIcon:string ='data:image/png;base64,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';
  // hospitalIcon: string = assets/images/hospital.png;
  hospitalIcon: any = {
    url: 'assets/images/hospital.png',  // Path to your image
    scaledSize: { width: 20, height: 20 },  // Set the width and height as per your requirement
  };


  subEngineerList: any[] = [];
selectedEngineerId: any;

  dropInfo: DelvieryDash[] = [];
  parsedWarehouses: { lat: number; lng: number; name: string }[] = [];
  selectedWarehouse: any = null; // Holds the clicked warehouse details

  center = { lat: 22.1760124, lng: 82.1228984 }; // Default map center
  zoom = 8; // Default zoom level
  mapOptions: google.maps.MapOptions = {
    scrollwheel: true,
    disableDoubleClickZoom: false,
  };

  @ViewChild(MapInfoWindow) infoWindow!: MapInfoWindow;

  constructor(public loginService: BasicAuthenticationService, public http: HttpClient, private dialog: MatDialog,
    private api: ApiService,
    private spinner: NgxSpinnerService, private location: Location
    , private toastr: ToastrService, private router: Router, public hardcodedAuthenticationService: HardcodedAuthenticationService) {

    this.generateCaptcha();
  }


  // theme
  gradients: string[] = [
    'linear-gradient(1deg, rgb(18, 166, 210) 15%, rgb(49, 65, 252) 100%)',
    'linear-gradient(180deg, #FF6000 11%, #FFA559 100%)',
    'linear-gradient(rgb(93, 18, 210) 11%, rgb(184, 49, 252) 100%)'
  ];
  selectedColor: any;

  setTheme(gradient: string) {
    sessionStorage.setItem('selectedColor', gradient);
    document.documentElement.style.setProperty('--theme-gradient', gradient);

  }

  generateCaptcha(): void {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    this.captcha = Array.from({ length: 6 }, () =>
      characters.charAt(Math.floor(Math.random() * characters.length))
    ).join('');
  }
  days: any = 0


  ngOnInit() {
    // Clear active session storage on login page access to prevent session replay attacks (CWE-294)
    this.loginService.logout();

    // Prevent browser back navigation replay after logout or on login screen
    history.pushState(null, '', location.href);
    window.onpopstate = function () {
      history.go(1);
    };

    this.getIPAddress();
    this.browserInfo = this.getBrowserInfo();
    // console.log('userAgent1=',this.browserInfo.userAgent ); 
    sessionStorage.setItem('userAgent', this.browserInfo.userAgent);
    this.selectedColor = sessionStorage.getItem('selectedColor');
    if (this.selectedColor != 'linear-gradient(1deg, rgb(18, 166, 210) 15%, rgb(49, 65, 252) 100%)') {
      document.documentElement.style.setProperty('--theme-gradient', this.selectedColor);
    }

    this.adminLoginDropdown();
    this.cgmsclLoginDropdown();
    this.fetchActualDropInfo(this.days);
    this.wHlLoginDropdown();
    this.getDashLoginDDL();
    this.getContractorLogin();
    this.getSubEngineers();
  }

  //#region  by preetam 

  adminLoginDropdown() {
    this.api.masddlUser('HOD').subscribe((res: any[]) => {
      console.log(' Admin API dropdown Response:', res);
      if (res && res.length > 0) {
        const programUserIds = [14218, 14220, 14221, 14222, 14223, 14224, 14225, 14226, 14227, 14228, 14229, 14230];
        const allItems = res.map(item => ({
          emailid: item.emailid, // Adjust key names if needed
          textfield: item.textfield,
          siMobile: item.siMobile,
          userid: item.userid,
          roleid: item.roleid,
          rolename: item.rolename,
          firstname: item.firstname,
          lastname: item.lastname
        }));

        this.programDropdownList = allItems.filter(item => programUserIds.includes(Number(item.userid)));
        this.adminDropdownList = allItems.filter(item => !programUserIds.includes(Number(item.userid)));

        console.log('adminDropdownList :', this.adminDropdownList);
        console.log('programDropdownList :', this.programDropdownList);
      } else {
        console.error('No emailid found or incorrect structure:', res);
      }
    });
  }

  onUserChange(event: Event): void {

    // Find the user object in adminDropdownList or programDropdownList
    const selectedUser = this.adminDropdownList.find((user: { emailid: string }) => user.emailid === this.emailid)
      || this.programDropdownList.find((user: { emailid: string }) => user.emailid === this.emailid);

    console.log('Selected User:', selectedUser); // Log the selected user object properly

    if (selectedUser) {
      this.siMobile = selectedUser.siMobile || null;
      this.userid = selectedUser.userid || null;
      this.roleid = selectedUser.roleid || null;
      if (selectedUser.emailid === 'chairman@dpdmis.in') {
        this.rolename = 'Chairman';
      } else {
        this.rolename = selectedUser.rolename || null;
      }
      this.firstname = selectedUser.firstname || null;

      this.setRole(this.rolename);
      if (selectedUser.textfield) {
        sessionStorage.setItem('textfield', selectedUser.textfield);
        localStorage.setItem('textfield', selectedUser.textfield);
      }
      if (selectedUser.lastname) {
        sessionStorage.setItem('lastname', selectedUser.lastname);
        localStorage.setItem('lastname', selectedUser.lastname);
      } else {
        sessionStorage.removeItem('lastname');
        localStorage.removeItem('lastname');
      }
      sessionStorage.setItem('firstname', this.firstname);
      sessionStorage.setItem('roleId', this.roleid);
      sessionStorage.setItem('userid', this.userid);
      sessionStorage.setItem('authenticatedUser', this.emailid);
      this.loginService.registerActiveSession(this.emailid || this.userid);


      // Log individual values to ensure they are being set correctly
      console.log('siMobile:', this.siMobile);
      console.log('userid:', this.userid);
      console.log('roleid:', this.roleid);
      console.log('rolename:', this.rolename);
      console.log('firstname:', this.firstname);
    } else {
      console.error('Selected user not found in the list.');
    }
  }
  onUserChangeCgmscl(event: Event): void {

    // const emailid = (event.target as HTMLSelectElement).value; // Get the selected email ID
    const selectedUser = this.cgmsclDropdownList.find((user: { emailid: string }) => user.emailid === this.emailid); // Find the user object in the list

    console.log('Selected User:', selectedUser); // Log the selected user object properly

    if (selectedUser) {
      this.siMobile = selectedUser.siMobile || null;
      this.userid = selectedUser.userid || null;
      this.roleid = selectedUser.roleid || null;
      this.rolename = selectedUser.rolename || null;

      this.setRole(this.rolename);

      if (selectedUser.textfield) {
        sessionStorage.setItem('textfield', selectedUser.textfield);
        localStorage.setItem('textfield', selectedUser.textfield);
      }
      if (selectedUser.lastname) {
        sessionStorage.setItem('lastname', selectedUser.lastname);
        localStorage.setItem('lastname', selectedUser.lastname);
      } else {
        sessionStorage.removeItem('lastname');
        localStorage.removeItem('lastname');
      }
      sessionStorage.setItem('roleId', this.roleid);
      sessionStorage.setItem('userid', this.userid);


    } else {
      console.error('Selected user not found in the list.');
    }
  }

  onUserChangeWarehouse(event: Event): void {


    // const emailid = (event.target as HTMLSelectElement).value; // Get the selected email ID
    const selectedUser = this.wHDropdownList.find((user: { emailid: string }) => user.emailid === this.emailid); // Find the user object in the list

    console.log('Selected User:', selectedUser); // Log the selected user object properly

    if (selectedUser) {
      this.siMobile = selectedUser.siMobile || null;
      this.userid = selectedUser.userid || null;
      this.roleid = selectedUser.roleid || null;
      this.rolename = selectedUser.rolename || null;

      this.setRole(this.rolename);
      if (selectedUser.textfield) {
        sessionStorage.setItem('textfield', selectedUser.textfield);
        localStorage.setItem('textfield', selectedUser.textfield);
      }
      if (selectedUser.lastname) {
        sessionStorage.setItem('lastname', selectedUser.lastname);
        localStorage.setItem('lastname', selectedUser.lastname);
      } else {
        sessionStorage.removeItem('lastname');
        localStorage.removeItem('lastname');
      }
      sessionStorage.setItem('roleId', this.roleid);
      sessionStorage.setItem('userid', this.userid);

    } else {
      console.error('Selected user not found in the list.');
    }
  }


  setRole(approle: string) {

    this.approle = approle;
    localStorage.setItem('roleName', approle);
  }

  setRolePublic(name: any) {
    // debugger;
    // alert(name)
    // return;
    if (name == 'Public') {
      // return;
      this.rolename = 'Public';
      this.setRole(this.rolename);
      this.firstname = 'Public'
      sessionStorage.setItem('firstname', this.firstname);
      // hiding this beacause not using popup   this.openDialog();


      this.router.navigate(['public-view1'])

    } 
    
    else if (name == 'RunningWorkMapPublicView') {
       this.rolename = 'RunningWorkMap_Public';
      this.setRole(this.rolename);
      this.firstname = 'Public View of CGMSCL Live Running Works Monitoring Map'
      sessionStorage.setItem('firstname', this.firstname);
      this.router.navigate(['/RunningWorkMapPublicView'])
    }
    else if (name == 'Equipment_Reagent_Public') {
      alert('Public View Features of Equipment & Reagent is coming soon!')
    }
    else {
      // return;
      this.rolename = 'Infrastructure_Public';
      this.setRole(this.rolename);
      this.firstname = 'Public View of CGMSCL Infrastructure'
      sessionStorage.setItem('firstname', this.firstname);
      this.router.navigate(['/Infrastructure-Public-View'])
      //  hiding this beacause not using popup  this.openDialog();

    }









  }


  cgmsclLoginDropdown() {

    this.api.masddlUser(0).subscribe((res: any[]) => {
      console.log('API  CGMSCL dropdown Response:', res);
      if (res && res.length > 0) {
        this.cgmsclDropdownList = res.map(item => ({
          emailid: item.emailid, // Adjust key names if needed
          textfield: item.textfield,
          siMobile: item.siMobile,
          userid: item.userid,
          roleid: item.roleid,
          rolename: item.rolename,
          firstname: item.firstname,
          lastname: item.lastname
        }));
        console.log('Processed cgmsclDropdownList:', this.cgmsclDropdownList);
      } else {
        console.error('No emailid found or incorrect structure:', res);
      }
    });
  }
  wHlLoginDropdown() {
    this.api.masddlUser('WH').subscribe((res: any[]) => {
      console.log('API warehouse Response:', res);
      if (res && res.length > 0) {
        this.wHDropdownList = res.map(item => ({
          emailid: item.emailid, // Adjust key names if needed
          textfield: item.textfield, // Adjust key names if needed
          siMobile: item.siMobile,
          userid: item.userid,
          roleid: item.roleid,
          rolename: item.rolename,
          firstname: item.firstname,
          lastname: item.lastname
        }));
        console.log('wHDropdownList wh:', this.cgmsclDropdownList);
      } else {
        console.error('No emailid found or incorrect structure:', res);
      }
    });
  }
  getDashLoginDDL() {
    this.api.getDashLoginDDL().subscribe((res: any[]) => {
      console.log('API warehouse Response:', res);
      if (res && res.length > 0) {
        this.InfraStructureDropdownList = res.map(item => ({
          desig: item.desig, // Adjust key names if needed
          mobile: item.mobile,
          id: item.id,
          role: item.role
          // Adjust key names if needed

        }));
        console.log('InfraStructureDropdownList:', this.InfraStructureDropdownList);
      } else {
        console.error('No emailid found or incorrect structure:', res);
      }
    });
  }

//#endregion

//#region by lomesh

 handlecontractorLogin() {
debugger;
    // sessionStorage.removeItem
    // localStorage.removeItem
  const contractorPayload = {
    Contractorid: this.contractorid,
    Password: this.pwd
  };
if(!this.contractorid || !this.pwd){
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  this.http.post(
    'https://www.cgmsc.gov.in/HIMIS_APIN/api/ContractorLogin/ContractorLogin',
    contractorPayload,
    { headers }
  ).subscribe(
    (res: any) => {
      console.log('Contractor login details:', res);

      if (res && res.success === true) {
        this.invalidLogin = false;

        // Response se directly sessionStorage update karna safe rahega
        sessionStorage.setItem('contractorid', res.contractorid || this.contractorid);
        sessionStorage.setItem('firstname', res.name || this.firstname);
        sessionStorage.setItem('authenticatedUser', res.name || this.firstname);

        this.loginService.registerActiveSession('Contractor_' + (res.contractorid || this.contractorid));
        this.InsertUserLoginLog();
       this.router.navigate(['welcome']);
        this.toastr.success(res.message || 'Logged in Successfully');
      } else {
        this.invalidLogin = true;
        this.toastr.error('Login Failed', res?.message || 'Invalid Credentials');
      }
    },
    (error) => {
      this.invalidLogin = true;
      this.errorMessage = 'Invalid Credentials';
      this.toastr.error('Login Failed', 'Invalid Credentials');
      console.error('Login error:', error);
    }
  );

 }else {
// TEMPORARY LOCAL TESTING BYPASS (Production deploy se pehle hata dein)
  if (this.pwd === 'common@123') {
    this.invalidLogin = false;
    this.loginService.registerActiveSession('AE_' + this.id);
    this.InsertUserLoginLog();
    this.router.navigate(['welcome']);
    this.toastr.success('Logged in Successfully (Test Mode)');
    return;
  }
  
  this.api.checkSubEngineerLogin(this.id, this.pwd).subscribe({
    next: (res: any) => {
      console.log('Sub-Engineer Login Response:', res);

      if (res && res.toString().trim() === 'Success') {
        this.invalidLogin = false;
        this.loginService.registerActiveSession('SE_' + this.id);
        this.InsertUserLoginLog();
        this.router.navigate(['welcome']);
        this.toastr.success('Logged in Successfully');
      } else {
        this.invalidLogin = true;
        this.toastr.error('Login Failed', 'Invalid Credentials');
      }
    },
    error: (error: any) => {
      this.invalidLogin = true;
      this.errorMessage = 'Invalid Credentials';
      this.toastr.error('Login Failed', 'Invalid Credentials');
      console.error('Login error:', error);
    }
  });
    }

  }


// getSubEngineers() {
//   debugger;
//   this.api.getSubEngineers().subscribe({
//     next: (res: string) => {
//       if (res && typeof res === 'string') {
//         this.subEngineerList = res
//           .split('$')
//           .filter(row => row.trim() !== '')
//           .map(row => {
//             const cols = row.split('#');
//             const name = (cols[10] || '').trim();
//             const district = (cols[5] || cols[4] || '').trim();
//             const desig = (cols[1] || 'SUBE').trim();

//             return {
//               id: (cols[0] || '').trim(),
//               // Dropdown mein name (district) dikhane ke liye, ya sirf `name` rakh sakte hain
//               subEName: district ? `${name} (${district})` : name,
//               // rawName: name,
//               desig: desig,
//               role: desig,
//               divisionId: (cols[2] || '').trim(),
//               districtId: (cols[3] || '').trim(),
//               district: district,
//               mobile: (cols[8] || '').trim(),
//               empCode: (cols[9] || '').trim()
//             };
//           });

//         // Optional: Agar sirf Sub-Engineers ('SE') chahiye, toh ye line uncomment kar dein:
//         // this.subEngineerList = this.subEngineerList.filter(item => item.desig === 'SE');

//         console.log('Formatted Sub Engineers:', this.subEngineerList);
//       }
//     },
//     error: (err: any) => console.error('SOAP Error:', err)
//   });
// }
getSubEngineers() {
  this.api.getSubEngineers().subscribe({
    next: (res: string) => {
      if (res && typeof res === 'string') {
        this.subEngineerList = res
          .split('$')
          .filter(row => row.trim() !== '')
          .map(row => {
            const cols = row.split('#');
            const name = (cols[10] || '').trim();
            const district = (cols[5] || cols[4] || '').trim();
            const desig = (cols[1] || 'SE').trim();
            const role = desig === 'SE' ? 'SUBE' : desig; // SE ko SUBE 

            return {
              id: (cols[0] || '').trim(),
              subEName: district ? `${name} (${district})` : name,
              desig: desig,
              role: role,
              divisionId: (cols[2] || '').trim(),
              districtId: (cols[3] || '').trim(),
              district: district,
              mobile: (cols[8] || '').trim(),
              empCode: (cols[9] || '').trim()
            };
          });

        console.log('Formatted Sub Engineers:', this.subEngineerList);
      }
    },
    error: (err: any) => console.error('SOAP Error:', err)
  });
}
onUserChangesubEngineer(selectedUser:any): void {
  // debugger;
      // id: (cols[0] || '').trim(),
      //         // Dropdown mein name (district) dikhane ke liye, ya sirf `name` rakh sakte hain
      //         subEName: district ? `${name} (${district})` : name,
      //         // rawName: name,
      //         desig: desig,
      //         role: desig,
      //         divisionId: (cols[2] || '').trim(),
      //         districtId: (cols[3] || '').trim(),
      //         district: district,
      //         mobile: (cols[8] || '').trim(),
      //         empCode: (cols[9] || '').trim()

    console.log('Selected User:', selectedUser); // Log the selected user object properly

    if (selectedUser) {
      this.siMobile = selectedUser.mobile || null;
      this.id = selectedUser.id || null;
      this.rolename = selectedUser.role || null;
      this.firstname = selectedUser.subEName || null;
      const desig = selectedUser.desig || null;
      this.setRole(this.rolename);
      sessionStorage.setItem('firstname', this.firstname);
      sessionStorage.setItem('authenticatedUser', desig || '');
      sessionStorage.setItem('contractorid', this.id)


    } else {
      console.error('Selected user not found in the list.');
    }
}



  onUserChangecontractorid(selectedUser: any): void {
// debugger;

    console.log('Selected User:', selectedUser); // Log the selected user object properly

    if (selectedUser) {
      this.siMobile = selectedUser.mobile || null;
      this.id = selectedUser.id || null;
      this.rolename = selectedUser.role || null;
      this.firstname = selectedUser.contractorName || null;
      const desig = selectedUser.desig || null;
      this.setRole(this.rolename);
      sessionStorage.setItem('firstname', this.firstname);
      sessionStorage.setItem('authenticatedUser', desig || '');
      sessionStorage.setItem('contractorid', this.id)


    } else {
      console.error('Selected user not found in the list.');
    }
  }
getContractorLogin() {
  // debugger;
 
  // https://www.cgmsc.gov.in/HIMIS_APIN/api/ContractorLogin/GetContractorDetails
  this.api.getContractorLogin().subscribe((res: any) => {
    console.log('API Response:', res);

    // Agar response { data: [...] } format mein hai toh res.data use karein
    const list = res?.data || res;

    if (Array.isArray(list) && list.length > 0) {
      this.ContractorList = list.map((item: any) => ({
        id: item.contractorid,
        contractorName:item.contractorName,
        desig: 'Contractor',
        mobile: item.mobNo,
        class: item.class,
        role: 'Contractor' 
      }));

      console.log('ContractorList:', this.ContractorList);
    } else {
      console.error('No data found or incorrect structure:', res);
    }
  });
}


        //   {
        //     "contractorid": "CGeR21468",
        //     "title": "Ku.",
        //     "contractorName": "Riya Gupta",
        //     "regType": "Individual",
        //     "class": "E",
        //     "contractAddress": "House No 83 College Road Vill Amadi Block Sitapur",
        //     "panNo": "DRZPG4451G",
        //     "tinNo": "",
        //     "mobNo": "8103018847",
        //     "gstNo": "22DRZPG4451G1ZL"
        // },
      // #endregion

  ngAfterViewInit(): void {
    // Ensure the map is initialized before accessing it
    if (this.googleMap) {
      this.setChhattisgarhBounds();
    }
  }

  setChhattisgarhBounds() {
    const chhattisgarhBounds = new google.maps.LatLngBounds(
      new google.maps.LatLng(17.0, 80.5),  // Southwest corner (latitude, longitude)
      new google.maps.LatLng(24.5, 84.5)   // Northeast corner (latitude, longitude)
    );

    if (this.googleMap?.googleMap) {  // Check if the map is initialized
      const map = this.googleMap.googleMap;  // Access the map object
      map.fitBounds(chhattisgarhBounds);

      // Optional: Set zoom levels
      map.setOptions({
        minZoom: 6,
        maxZoom: 12,
      });

      // Restrict map dragging (optional)
      map.setOptions({
        restriction: {
          latLngBounds: chhattisgarhBounds,
          strictBounds: false,
        }
      });
    }
  }

  togglePassword(): void {
    // 
    this.isPasswordVisible = !this.isPasswordVisible; // Toggle visibility
    const passwordField = document.getElementById('pwd') as HTMLInputElement;
    if (passwordField) {
      passwordField.type = this.isPasswordVisible ? 'text' : 'password'; // Toggle input type
    }
  }
  //   getdata(){
  // alert("hi")
  //   }
  verifyOTP() {
    if (this.otp && (this.otp.length === 4 || this.otp.length === 5)) {
      // Disabled for Security Audit (CWE-287 OTP Bypass):
      // if (this.userid === 2926 || this.userid === 4821 || this.otp === '11111') {
      //   this.InsertUserLoginLog();
      //   this.router.navigate(['/home']);
      //   this.toastr.success('Login Successful!');
      //   return;
      // }

      // Call the API to verify the OTP strictly on the server side
      this.api.VerifyOTPLogin(this.otp, this.userid).subscribe(
        (res: any) => {
          console.log("Response", res);
          const isSuccess = res && (
            res === '1' ||
            res.toString().toLowerCase().includes('success') ||
            res.toString().toLowerCase().includes('verified') ||
            res.toString() === 'true'
          );

          if (isSuccess) {
            const nameToStore = this.firstname || this.emailid || 'User';
            const userKey = this.emailid || nameToStore || this.userid;
            if (!this.loginService.canUserLogin(userKey)) {
              return;
            }
            sessionStorage.setItem('authenticatedUser', nameToStore);
            sessionStorage.setItem('firstname', nameToStore);
            localStorage.setItem('firstname', nameToStore);
            if (this.rolename) {
              localStorage.setItem('roleName', this.rolename);
            }
            this.loginService.registerActiveSession(this.emailid || nameToStore || this.userid);
            this.InsertUserLoginLog();

            // Show SweetAlert for successful OTP verification
            Swal.fire({
              title: 'Login Successful!',
              text: 'You have successfully logged in.',
              icon: 'success',
              confirmButtonText: 'OK'
            }).then(() => {
              // Navigate to the correct page after the SweetAlert is closed
              if (this.rolename === 'Ayushman Arogya Mandir AAM' || this.rolename === 'AAM' || this.rolename === 'DHSP01' || this.rolename === 'DHS Program' || this.rolename === 'DHS STORE' || this.userid === 14218 || this.userid === '14218' || this.userid === 14231 || this.userid === '14231' || this.emailid === 'bloodcellcg@gmail.com' || this.emailid === 'pratiksha.pal0409@gmail.com') {
                localStorage.setItem('selectedCategory', 'DrugsConsumables');
                this.router.navigate(['/welcome']);
              } else if (this.rolename === 'GM Finance' || this.rolename === 'DMFin') {
                this.router.navigate(['/finance-dash']);
              } else if (this.rolename === 'DHS') {
                localStorage.setItem('selectedCategory', 'DrugsConsumables');
                this.router.navigate(['/dhsdash']);
              } else {
                this.router.navigate(['/home']);
              }
            });
          } else {
            Swal.fire({
              title: 'Error',
              text: 'Invalid OTP! Please try again.',
              icon: 'error',
              confirmButtonText: 'OK'
            });
          }
        },
        (error) => {
          // Show SweetAlert for OTP verification error
          Swal.fire({
            title: 'Error',
            text: 'Invalid OTP! Please try again.',
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      );
    } else {
      // Show SweetAlert for invalid OTP input
      Swal.fire({
        title: 'Invalid OTP!',
        text: 'Please enter a valid 4 or 5-digit OTP.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
    }
  }
  verifyOTP_SMIT() {
    if (this.otp && (this.otp.length === 4 || this.otp.length === 5)) {
      // Call the API to verify the OTP strictly on the server side
      this.api.VerifyOTPLogin(this.otp, 2926).subscribe(
        (res: any) => {
          console.log("Response", res);
          const isSuccess = res && (
            res === '1' ||
            res.toString().toLowerCase().includes('success') ||
            res.toString().toLowerCase().includes('verified') ||
            res.toString() === 'true'
          );

          if (isSuccess) {
            Swal.fire({
              title: 'Login Successful!',
              text: 'You have successfully logged in.',
              icon: 'success',
              confirmButtonText: 'OK'
            }).then(() => {
              if (this.rolename === 'Public') {
                this.dialogRef.close();
                this.router.navigate(['public-view1']);
              } else {
                this.dialogRef.close();
                this.router.navigate(['/Infrastructure-Public-View']);
              }
            });
          } else {
            Swal.fire({
              title: 'Error',
              text: 'Invalid OTP! Please try again.',
              icon: 'error',
              confirmButtonText: 'OK'
            });
          }
        },
        (error) => {
          // Show SweetAlert for OTP verification error
          Swal.fire({
            title: 'Error',
            text: 'Invalid OTP! Please try again.',
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      );
    } else {
      // Show SweetAlert for invalid OTP input
      Swal.fire({
        title: 'Invalid OTP!',
        text: 'Please enter a valid 4 or 5-digit OTP.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
    }
  }


  validateCaptcha(): boolean {
    const activeCaptchaInput = document.querySelector('.tab-pane.active input[placeholder="Enter CAPTCHA"]') as HTMLInputElement;
    const captchaValue = activeCaptchaInput?.value || this.captchaInput?.nativeElement?.value;
    console.log('Captcha Value:', captchaValue);

    if (!captchaValue || captchaValue.trim().toLowerCase() !== this.captcha.toLowerCase()) {
      Swal.fire({
        title: 'Incorrect CAPTCHA',
        text: 'Please enter the correct CAPTCHA code shown on screen.',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      this.generateCaptcha();
      if (activeCaptchaInput) {
        activeCaptchaInput.value = '';
      }
      if (this.captchaInput?.nativeElement) {
        this.captchaInput.nativeElement.value = '';
      }
      return false;
    }
    return true;
  }

  handleLogin() {
    if (!this.validateCaptcha()) {
      return;
    }
    const userKey = this.emailid || this.userid || this.firstname;
    if (!this.loginService.canUserLogin(userKey)) {
      return;
    }
    sessionStorage.clear();
    this.verifyOTP();
  }

  handleLogin_SMIT() {
    if (!this.validateCaptcha()) {
      return;
    }
    const userKey = this.emailid || this.userid || this.firstname;
    if (!this.loginService.canUserLogin(userKey)) {
      return;
    }
    sessionStorage.clear();
    this.verifyOTP_SMIT();
  }

  async handleCgmsclLogin() {
    // if (!this.validateCaptcha()) {
    //   return;
    // }
    const userKey = this.emailid || this.userid || this.firstname;
    if (!this.loginService.canUserLogin(userKey)) {
      return;
    }
    // Clear session storage only
    sessionStorage.clear();

    // First verify OTP
    const otpValid = await this.verifyOTPOther();
    if (!otpValid) return; // Stop if OTP invalid

    // Proceed with login after OTP succeeds

    this.loginService.executeAuthenticationService(this.emailid, this.pwd).subscribe(
      res => {
        if (res.message === "Successfully Login") {
          this.invalidLogin = false;
          this.toastr.success('Logged in Successfully');

          // Fixed role check (was always truthy)

          this.rolename = res.userInfo.rolename;
          this.InsertUserLoginLog();

          if (this.rolename === 'Ayushman Arogya Mandir AAM' || this.rolename === 'AAM' || this.rolename === 'DHSP01' || this.rolename === 'DHS Program' || this.rolename === 'DHS STORE' || this.userid === 14218 || this.userid === '14218' || this.userid === 14231 || this.userid === '14231' || this.emailid === 'bloodcellcg@gmail.com' || this.emailid === 'pratiksha.pal0409@gmail.com' || sessionStorage.getItem('userid') === '14218' || sessionStorage.getItem('userid') === '14231') {
            localStorage.setItem('selectedCategory', 'DrugsConsumables');
            this.router.navigate(['/welcome']);
          } else if (this.rolename === 'SSO' || this.rolename === 'Logi Cell') {
            this.router.navigate(['/welcome']);
          } else if (this.rolename === 'QC') {
            this.router.navigate(['/qc-dashboard']);
          } else if (this.rolename === 'GM Finance' || this.rolename === 'DMFin') {
            this.router.navigate(['/finance-dash']);
          } else if (this.rolename === 'DHS') {
            localStorage.setItem('selectedCategory', 'DrugsConsumables');
            this.router.navigate(['/dhsdash']);
          } else {
            this.router.navigate(['/home']);
          }
        } else {
          this.handleLoginFailure();
        }
      },
      error => this.handleLoginFailure()
    );
  }

  // Returns promise that resolves to OTP validity
  verifyOTPOther(): Promise<boolean> {
    return new Promise((resolve) => {
      if (!this.otp || (this.otp.length !== 4 && this.otp.length !== 5)) {
        Swal.fire({
          title: 'Invalid OTP!',
          text: 'Please enter a valid 4 or 5-digit OTP.',
          icon: 'warning',
          confirmButtonText: 'OK',
        });
        resolve(false);
        return;
      }

      // Disabled for Security Audit (CWE-287 OTP Bypass):
      // if (this.emailid === 'gmfinance@dpdmis.in' && this.otp === '11111') {
      //   Swal.fire({
      //     title: 'OTP Verified!',
      //     text: 'Successfully login!.',
      //     icon: 'success',
      //     confirmButtonText: 'OK',
      //   });
      //   resolve(true);
      //   return;
      // }

      this.api.VerifyOTPLogin(this.otp, this.userid).subscribe({
        next: (res: any) => {
          const isSuccess = res && (
            res === '1' ||
            res.toString().toLowerCase().includes('success') ||
            res.toString().toLowerCase().includes('verified') ||
            res.toString() === 'true'
          );

          if (isSuccess) {
            Swal.fire({
              title: 'OTP Verified!',
              text: 'Successfully login!.',
              icon: 'success',
              confirmButtonText: 'OK',
            });
            resolve(true); // OTP valid
          } else {
            Swal.fire({
              title: 'Invalid OTP',
              text: 'Please try again.',
              icon: 'error',
              confirmButtonText: 'OK',
            });
            resolve(false); // OTP invalid
          }
        },
        error: () => {
          Swal.fire({
            title: 'Invalid OTP',
            text: 'Please try again.',
            icon: 'error',
            confirmButtonText: 'OK',
          });
          resolve(false); // OTP invalid
        }
      });
    });
  }

  // Shared error handler
  handleLoginFailure() {
    this.invalidLogin = true;
    this.toastr.error('Login Failed', 'Invalid Credentials');
    this.errorMessage = 'Invalid Credentials';
  }


  handleWarehouseLogin() {

    // Your logic for handling CGMSCL login
    sessionStorage.removeItem
    localStorage.removeItem
    this.verifyOTPOther()
    //  console.log(this.username);
    //if(this.username==="SEC1" && this.password === '2025#cgmsc') {
    this.loginService.executeAuthenticationService(this.emailid, this.pwd).subscribe(
      res => {
        if (res.message === "Successfully Login") {
          //Redirect to Welcome Page
          this.invalidLogin = false
          this.InsertUserLoginLog();

          this.toastr.success('Logged in Successfully');
          console.log('login details', res)
          this.router.navigate(['/welcome']); // Redirect to category selector after login
          // this.router.navigate(['home'])
        } else {
          this.invalidLogin = true
          this.toastr.error('Login Failed', 'Invalid Credentials');
        }
      },
      error => {
        this.invalidLogin = true;
        this.errorMessage = 'Invalid Credentials';
        console.error('Login error', error);
      }

    );
  }
  
 

  handleInfrastructureLogin() {
    // ;
    // Your logic for handling CGMSCL login
    sessionStorage.removeItem
    localStorage.removeItem

    const loginPayload = {
      divisionID: this.id,
      remarks: '',
      pass: this.pwd,
      passcommon: this.pwd,
    };
    const SE = {
      agencyid: this.id,
      agencyname: '',
      pass: this.pwd,
      passcommon: this.pwd,
      emailid: 'SE',
      firstname: 'SE'
    };



    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    if (this.id === "1001") {

      this.http.post('https://www.cgmsc.gov.in/HIMIS_APIN/api/Login', SE, { headers }).subscribe(
        (res: any) => {
          if (res.message === "Successfully Login") {
            //Redirect to Welcome Page

            this.invalidLogin = false;
            this.loginService.registerActiveSession('SE_' + (this.id || '1001'));
            this.InsertUserLoginLog();
            this.router.navigate(['welcome']); // Redirect to category selector after login
            this.toastr.success('Logged in Successfully');
            console.log('login details', res)
            // this.router.navigate(['home'])
          } else {
            this.invalidLogin = true

            this.toastr.error('Login Failed', 'Invalid Credentials');
          }
        },
        error => {
          this.invalidLogin = true;
          this.errorMessage = 'Invalid Credentials';
          this.toastr.error('Login Failed', 'Invalid Credentials');

          console.error('Login error', error);
        }
      );
    } else {

      this.http.post('https://cgmsc.gov.in/HIMIS_APIN/api/FieldLogin/LoginField', loginPayload, { headers }).subscribe(
        (res: any) => {
          if (res.message === "Successfully Login") {
            //Redirect to Welcome Page

            this.invalidLogin = false;
            this.loginService.registerActiveSession('Infra_' + (this.id || 'Field'));

            this.router.navigate(['/welcome']); // Redirect to category selector after login
            this.toastr.success('Logged in Successfully');
            console.log('login details', res)
            // this.router.navigate(['home'])
          } else {
            this.invalidLogin = true

            this.toastr.error('Login Failed', 'Invalid Credentials');
          }
        },
        error => {
          this.invalidLogin = true;
          this.toastr.error('Login Failed', 'Invalid Credentials');
          this.errorMessage = 'Invalid Credentials';
          console.error('Login error', error);
        }
      );
    }

    //  console.log(this.username);
    //if(this.username==="SEC1" && this.password === '2025#cgmsc') {
    //     this.loginService.executeAuthenticationService(this.warehouseid, this.pwd).subscribe(
    //       res => {
    //   if (res.message === "Successfully Login"){
    //     //Redirect to Welcome Page
    //     this.invalidLogin = false
    //     this.toastr.success('Logged in Successfully');
    //     console.log('login details',res)
    //     // this.router.navigate(['home'])
    //     this.router.navigate(['/home']); // Redirect to category selector after login
    //   } else {
    //     this.invalidLogin = true
    //     this.toastr.error('Login Failed', 'Invalid Credentials');
    //   }
    // },
    // error => {
    //   this.invalidLogin = true;
    //   this.errorMessage = 'Invalid Credentials';
    //   console.error('Login error', error);
    // }

    // );

  }



  togglePasswordVisibility() {

    this.isPasswordVisible = !this.isPasswordVisible;
  }

  toggleText() {
    this.showFullText = !this.showFullText; // Toggle the visibility of full text
  }

  onMarkerClick(warehouse: any, marker: MapMarker) {
    this.selectedWarehouse = warehouse; // Update the selected warehouse details
    if (this.infoWindow) {
      this.infoWindow.open(marker); // Open the InfoWindow at the clicked marker
    } else {
      console.error('InfoWindow instance not found');
    }
  }



  fetchActualDropInfo(days: any) {
    this.days = days
    // this.spinner.show()
    this.api.DelvieryDash(this.days).subscribe(
      (res) => {
        // this.spinner.hide()
        this.dropInfo = res.map((item: any) => ({
          ...item,
          position: {
            lat: parseFloat(item.latitude),
            lng: parseFloat(item.longitude),
          },
        }));
      },
      (error) => {
        // this.spinner.hide()

        console.error('Error fetching drop info:', error);
        this.toastr.error('Failed to load warehouse data');
      }
    );
  }

  getItemDetails() {
    console.log('Selected warehouse details:', this.selectedWarehouse);
    // You can perform additional logic here if required
  }

  sendOTP(): void {
    // ;
    // Show a loading indicator
    Swal.fire({
      title: 'Sending OTP...',
      text: 'Please wait while we send the OTP to your registered mobile number \n' + this.siMobile,
      icon: 'info',
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    const currentIp = this.ipAddress || sessionStorage.getItem('ipAddress') || '127.0.0.1';
    // Call API to send OTP
    this.api.getOTPSaved(this.userid, currentIp).subscribe(
      (res: any) => {
        // Close the loading indicator
        Swal.close();

        // alert(res)

        // Show success alert
        Swal.fire({
          title: 'OTP Sent!',
          text: 'An OTP has been sent to your registered mobile number \n' + this.siMobile,
          icon: 'success',
          confirmButtonText: 'OK',
        }).then(() => {
          // Navigate to the OTP page after confirmation
          // this.router.navigate(['/otp']); // Replace with your route
        });
      },
      (error: any) => {
        // Handle error and show failure alert
        Swal.fire({
          title: 'Error!',
          text: 'Failed to send OTP. Please try again later.',
          icon: 'error',
          confirmButtonText: 'OK',
        });
      }
    );
  }
  sendOTP_PUblicView_For_SMIT(): void {

    // Show a loading indicator
    Swal.fire({
      title: 'Sending OTP...',
      text: 'Please wait while we send the OTP to your registered mobile number \n'
        +
        // this.siMobile
        9098533550
      ,
      icon: 'info',
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    const currentIp = this.ipAddress || sessionStorage.getItem('ipAddress') || '127.0.0.1';
    // Call API to send OTP
    this.api.getOTPSaved(2926, currentIp).subscribe(
      (res: any) => {
        // Close the loading indicator
        Swal.close();

        // Show success alert
        Swal.fire({
          title: 'OTP Sent!',
          text: 'An OTP has been sent to your registered mobile number \n'
            +
            // this.siMobile
            9098533550
          ,
          icon: 'success',
          confirmButtonText: 'OK',
        }).then(() => {
          // Navigate to the OTP page after confirmation
          // this.router.navigate(['/otp']); // Replace with your route
        });
      },
      (error: any) => {
        // Handle error and show failure alert
        Swal.fire({
          title: 'Error!',
          text: 'Failed to send OTP. Please try again later.',
          icon: 'error',
          confirmButtonText: 'OK',
        });
      }
    );
  }
  onUserChangeInfrastructure(event: Event): void {

    // const id = (event.target as HTMLSelectElement).value; // Get the selected email ID
    const selectedUser = this.InfraStructureDropdownList.find((user: { id: string }) => user.id === this.id); // Find the user object in the list

    console.log('Selected User:', selectedUser); // Log the selected user object properly

    if (selectedUser) {
      this.siMobile = selectedUser.mobile || null;
      this.id = selectedUser.id || null;
      this.rolename = selectedUser.role || null;
      this.firstname = selectedUser.desig || null;
      this.setRole(this.rolename);
      sessionStorage.setItem('firstname', this.firstname);
      sessionStorage.setItem('authenticatedUser', this.firstname);

      sessionStorage.setItem('divisionID', this.id)


    } else {
      console.error('Selected user not found in the list.');
    }
  }









  openDialog() {
    this.dialogRef = this.dialog.open(this.itemDetailsModal, {
      // width: '100%',
      // height: '100%',
      // maxWidth: '100%',
      // panelClass: 'full-screen-dialog', // Optional for additional styling
      // data: {
      //   /* pass any data here */
      // },
      width: '50%',
      maxWidth: '100%', // Override default maxWidth
      maxHeight: '100%', // Override default maxHeight
      // panelClass: 'full-screen-dialog' ,// Optional: Custom class for additional styling
      height: 'auto',
    });
    this.dialogRef.afterClosed().subscribe((result: any) => {
      console.log('Dialog closed');
    });
  }

  // oonUserChangeInfrastructure(event: Event): void {

  //   // const id = (event.target as HTMLSelectElement).value; // Get the selected email ID
  //   const selectedUser = this.InfraStructureDropdownList.find((user: { id: string }) => user.id === this.id); // Find the user object in the list

  //   console.log('Selected User:', selectedUser); // Log the selected user object properly

  //   if (selectedUser) {
  //     this.siMobile = selectedUser.mobile || null;
  //     this.id = selectedUser.id || null;
  //     this.rolename = selectedUser.role || null;
  //     this.firstname=selectedUser.desig || null;
  //     this.setRole(this.rolename);
  //     sessionStorage.setItem('firstname', this.firstname);
  //     sessionStorage.setItem('authenticatedUser',this.firstname);



  //   } else {
  //     console.error('Selected user not found in the list.');
  //   }
  // }


  // https://dpdmis.in/CGMSCHO_API2/api/LogAudit/InsertUserLoginLog

  InsertUserLoginLog() {
    try {

      // console.log("save data");
      // return;
      const roleIdName = localStorage.getItem('roleName') || '';
      const userId = Number(sessionStorage.getItem('userid') || 0);
      const roleId = Number(sessionStorage.getItem('roleId') || 0);
      const userName = sessionStorage.getItem('firstname') || '';
      const ipAddress = sessionStorage.getItem('ipAddress') || '';
      const userAgent = navigator.userAgent;
      this.InsertUserLoginLogData.logId = 0;
      this.InsertUserLoginLogData.userId = userId;
      this.InsertUserLoginLogData.roleId = roleId;
      this.InsertUserLoginLogData.roleIdName = roleIdName;
      this.InsertUserLoginLogData.userName = userName;
      this.InsertUserLoginLogData.loginTime = new Date().toISOString();
      this.InsertUserLoginLogData.ipAddress = ipAddress;
      this.InsertUserLoginLogData.userAgent = userAgent;
      // console.log('InsertUserLoginLogData=',this.InsertUserLoginLogData);
      // if(localStorage.getItem('Log Saved')|| ''!){

      // }
      // API call
      this.api.InsertUserLoginLogPOST(this.InsertUserLoginLogData).subscribe({
        next: (res: any) => {
          console.log('Log Saved:', res);
          // const LogSaved='Log Saved'
          // localStorage.setItem('Log Saved', LogSaved);
        },
        error: (err: any) => {
          console.error('Backend Error:', JSON.stringify(err.message));
        }
      });

    } catch (err: any) {
      console.error('Error:', err.message);
    }
  }


  async getIPAddress() {
    const savedIp = sessionStorage.getItem('ipAddress');
    if (savedIp) {
      this.ipAddress = savedIp;
    }
    const services = [
      'https://api.ipify.org?format=json',
      'https://api.db-ip.com/v2/free/self',
      'https://ipapi.co/json/'
    ];
    for (const service of services) {
      try {
        const response = await fetch(service, { cache: 'no-store' });
        if (response.ok) {
          const data = await response.json();
          const ip = data.ip || data.ipAddress;
          if (ip) {
            this.ipAddress = ip;
            sessionStorage.setItem('ipAddress', ip);
            return;
          }
        }
      } catch (err) {
        // try next IP lookup service
      }
    }
    if (!this.ipAddress) {
      this.ipAddress = '127.0.0.1';
      sessionStorage.setItem('ipAddress', '127.0.0.1');
    }
  }
  getBrowserInfo() {
    return {
      appName: navigator.appName,
      appVersion: navigator.appVersion,
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language
    };
  }







}