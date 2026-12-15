import { Component, OnInit, HostListener, DoCheck, ChangeDetectorRef } from '@angular/core';
import { Router, NavigationEnd, NavigationStart } from '@angular/router';
import { HardcodedAuthenticationService } from './service/authentication/hardcoded-authentication.service';
import { ToastrService } from 'ngx-toastr';
import { MenuServiceService } from './service/menu-service.service';
import { BasicAuthenticationService } from './service/authentication/basic-authentication.service';
import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';

// import { TokenService } from './services/token.service';
import { ApiService } from './service/api.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})


export class AppComponent implements OnInit, DoCheck {

  deferredPrompt: any;
  showButton = false;
  title!: 'CGMSC DASHBOARD'
  isLoginPage = false;
  roleName = localStorage.getItem('roleName')
  firstname = sessionStorage.getItem('firstname')

  @HostListener('window:beforeinstallprompt', ['$event'])
  onbeforeinstallprompt(e: Event) {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later.
    this.deferredPrompt = e;
    // Update UI notify the user they can install the PWA
    this.showButton = true;
  }

  // Concurrent Login Detection (CWE-287) across browser tabs & windows
  @HostListener('window:storage', ['$event'])
  onStorageChange(event: StorageEvent) {
    // Storage listener reserved for cross-tab events
  }

  // Excessive Session Timeout Mitigation (CWE-613) - Disabled per user request
  // private readonly INACTIVITY_LIMIT_MS = 15 * 60 * 1000; // 15 Minutes
  // private inactivityTimer: any;

  // @HostListener('window:mousemove')
  // @HostListener('window:keydown')
  // @HostListener('window:click')
  // @HostListener('window:scroll')
  // @HostListener('window:touchstart')
  // resetInactivityTimer() {
  //   if (this.basicAuthentication.isUserLogedIn()) {
  //     if (this.basicAuthentication.checkAndHandleSessionTimeout()) {
  //       return;
  //     }
  //     this.basicAuthentication.updateLastActivityTime();
  //     clearTimeout(this.inactivityTimer);
  //     this.inactivityTimer = setTimeout(() => {
  //       this.handleInactivityTimeout();
  //     }, this.INACTIVITY_LIMIT_MS);
  //   }
  // }

  // private handleInactivityTimeout() {
  //   if (this.basicAuthentication.isUserLogedIn()) {
  //     this.basicAuthentication.checkAndHandleSessionTimeout();
  //   }
  // }


  isExternalLink(route: string): boolean {
    return route.startsWith('http://') || route.startsWith('https://');
  }



  menuItems: any[] = [];
  expandedMenus: { [key: string]: boolean } = {}; // Track expanded state for each menu item

  toggleSubmenu(menuLabel: string, parentLabel?: string, grandParentLabel?: string): void {
    for (const key in this.expandedMenus) {
      if (key !== menuLabel && key !== parentLabel && key !== grandParentLabel) {
        this.expandedMenus[key] = false; // Collapse all other menus
      }
    }

    // Toggle the clicked submenu
    this.expandedMenus[menuLabel] = !this.expandedMenus[menuLabel];
  }
  role: any = ''; // Dynamic role
  constructor(private location: Location, private cdr: ChangeDetectorRef, private menuService: MenuServiceService,
    private toastr: ToastrService, private router: Router,
    public basicAuthentication: BasicAuthenticationService, private Service: ApiService,
    private https: HttpClient, private spinner: NgxSpinnerService) { }





  logout() {
    // 


    if (sessionStorage.getItem('roleId') === '482') {
      sessionStorage.clear();
      localStorage.clear();
      this.basicAuthentication.logout();
      this.toastr.success('Logout Successfully');
      this.router.navigate(['collector-login'])

    } else {
      sessionStorage.clear();
      localStorage.clear();
      this.basicAuthentication.logout();
      this.toastr.success('Logout Successfully');
      this.router.navigate(['login'])
    }
  }

  goBack(): void {
    this.location.back();
  }


  ngOnInit(): void {
    if (this.basicAuthentication.isUserLogedIn()) {
      // Session timeout auto-logout disabled per user request
      // if (this.basicAuthentication.checkAndHandleSessionTimeout()) {
      //   return;
      // }
      this.basicAuthentication.isSessionValid();
    }
    // this.resetInactivityTimer();

    // Periodic check every 10 seconds for 15-minute inactivity session timeout - Disabled per user request
    // setInterval(() => {
    //   if (this.basicAuthentication.isUserLogedIn()) {
    //     this.basicAuthentication.checkAndHandleSessionTimeout();
    //   }
    // }, 10000);

    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.spinner.hide(); // Prevent spinner from getting stuck if user navigates back while loading
      }
      if (event instanceof NavigationEnd) {
        this.isLoginPage = (event.urlAfterRedirects === '/login' || event.urlAfterRedirects === '/otp' || event.urlAfterRedirects === '/collector-login' || event.urlAfterRedirects === '/public-view' || event.urlAfterRedirects === '/GrowthInProcurmentTabPublic' || event.urlAfterRedirects === '/distributionPublic' || event.urlAfterRedirects === '/IndentPendingWHdashPublic');

        this.role = this.basicAuthentication.getRole().roleName; // Fetch dynamic role from the authentication service
        this.updateMenu();
      }
    });


  }





  ngDoCheck(): void {
    // 

    const role = this.basicAuthentication.getRole().roleName; // Fetch dynamic role from the authentication service
    // this.role = this.basicAuthentication.getRole().roleName; // Fetch dynamic role from the authentication service

    this.roleName = role;
    this.firstname = sessionStorage.getItem('firstname') || localStorage.getItem('firstname') || sessionStorage.getItem('authenticatedUser') || '';
    if (this.firstname === 'Public') {
      this.firstname = 'Public View Of Drugs and Consumables';
    }
    this.cdr.detectChanges();

  }
  private updateMenu() {
    if (this.role === 'Ayushman Arogya Mandir AAM' || this.role === 'AAM' || this.role === 'DHSP01' || this.role === 'DHS Program' || this.role === 'DHS STORE' || this.menuService.isDHSP01User(this.role)) {
      this.menuItems = this.menuService.getMenuItems(this.role);
      return;
    }
    // Check if the role has categories or direct items
    const hasCategories = ['SEC1', 'Finance Consultant', 'DHS', 'DHS STORE', 'CME', 'DME1', 'Collector'].includes(this.role);

    if (hasCategories) {
      const category = this.menuService.getSelectedCategory();
      if (category) {
        this.menuItems = this.menuService.getMenuItems(this.role);
      } else {
        // Handle the case where no category is selected
        this.menuItems = [];
      }
    } else {
      // For roles without categories, fetch items directly
      this.menuItems = this.menuService.getMenuItems(this.role);
    }
  }

  addToHomeScreen() {
    // Hide the app provided install promotion
    this.showButton = false;
    // Show the install prompt
    this.deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    this.deferredPrompt.userChoice.then((choiceResult: { outcome: string; }) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the A2HS prompt');
      } else {
        console.log('User dismissed the A2HS prompt');
      }
      this.deferredPrompt = null;
    });
  }
  hideAddToHomeScreen() {
    this.showButton = false
  }
  handleOutsideClick(event: Event) {
    if (this.showButton) {
      this.hideAddToHomeScreen()
    }
  }
  handleInsideClick(event: Event) {
    event.stopPropagation();
  }

  isCollectorLogin(): boolean {
    return this.router.url === '/collector-login';
  }
}