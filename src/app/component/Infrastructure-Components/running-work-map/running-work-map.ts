import { Component, OnInit, AfterViewInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NgSelectModule } from '@ng-select/ng-select';
import { GetDistrict, MainScheme } from 'src/app/Model/DashProgressCount';
import { ApiService } from 'src/app/service/api.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { SearchingWorkComponent } from '../searching-work/searching-work.component';
import { ToastrService } from 'ngx-toastr';
declare const L: any;

@Component({
  selector: 'app-running-work-map',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule, SearchingWorkComponent],
  templateUrl: './running-work-map.html',
  styleUrl: './running-work-map.css'
})
export class RunningWorkMap implements OnInit, AfterViewInit, OnDestroy {
Did: string | null = '0';
isDivisionUser: boolean = false;
  mainSchemeID: any = 0;
  districT_ID: any = null;
  searchText: string = '';

  divisions = [
    { Did: '0', name: 'All' },
    { Did: 'D1004', name: 'Raipur' },
    { Did: 'D1017', name: 'Surguja' },
    { Did: 'D1024', name: 'Bilaspur' },
    { Did: 'D1001', name: 'Durg' },
    { Did: 'D1031', name: 'Bastar' }
  ];

  mainscheme: MainScheme[] = [];
  GetDistrict: GetDistrict[] = [];
  isall: boolean = true;

  private map: any;
  private markersLayer: any;
  private cgBounds: any = null;
  private cgGeoJsonData: any = null;

  allWorks: any[] = [];
  filteredWorks: any[] = [];
  plottedCount: number = 0;
  skippedCoordsCount: number = 0;
  selectedWork: any = null;
  showWorkListDrawer: boolean = false;

  // Image Carousel Modal State
  isImageModalOpen = false;
  carouselImages: { url: string; caption?: string }[] = [];
  carouselIndex = 0;
  selectedModalWork: any = null;

  // SearchingWorkComponent Modal State
  isSearchingWorkModalOpen = false;
  selectedSearchWorkCode: string | null = null;
  selectedSearchWork: any = null;
imagedata: any;
progressImages: string[] = [];
  imageBaseUrl = 'https://cgmsc.gov.in/himisr/ProgressImages/';
  isDivisionLocked: boolean = false;
  constructor(
    private http: HttpClient,
    public api: ApiService,
    public spinner: NgxSpinnerService,
    private ngZone: NgZone,private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    //  var roleName  = localStorage.getItem('roleName');
    //     if (roleName == 'Division') {
    //   this.Did = sessionStorage.getItem('divisionID');
   
    // }
    this.applyInitialDivisionFromStorage();
    this.registerPopupBridge();
    this.getmain_scheme();
    this.GetDistricts();
    this.fetchWorks();
  }

  ngAfterViewInit(): void {
    this.registerPopupBridge();
    if (typeof L !== 'undefined') {
      this.initMapWithCgMask();
    }
  }

  ngOnDestroy(): void {
    delete (window as any).openWorkImageCarousel;
    delete (window as any).openSearchingWorkModal;
  }
private applyInitialDivisionFromStorage(): void {
  const roleName = localStorage.getItem('roleName');
  const sessionDivId = sessionStorage.getItem('divisionID');
  const hasSessionDiv = Boolean(sessionDivId && sessionDivId.trim() !== '');

  if (roleName === 'Division' && hasSessionDiv) {
    this.Did = sessionDivId!.trim();
    this.isDivisionLocked = true;
  } else {
    this.Did = '0';
    this.isDivisionLocked = false;
  }
}


onResetFilters(): void {
  this.applyInitialDivisionFromStorage();
  this.mainSchemeID = 0;
  this.districT_ID = null;
  this.searchText = '';
  this.selectedWork = null;
  this.fetchWorks();
}

  private findWorkById(workId: any): any {
    return (
      this.filteredWorks.find(
        (item) => String(item.work_Id ?? item.workId ?? item.id) === String(workId)
      ) ||
      this.allWorks.find(
        (item) => String(item.work_Id ?? item.workId ?? item.id) === String(workId)
      )
    );
  }

  private extractWorkCode(work: any): string {
    return String(
      work?.workCode ??
      work?.work_Code ??
      work?.WorkCode ??
      work?.work_Id ??
      work?.workId ??
      work?.id ??
      ''
    ).trim();
  }

  private registerPopupBridge(): void {
    (window as any).openWorkImageCarousel = (workId: any) => {
      this.ngZone.run(() => {
        const found = this.findWorkById(workId);
        if (found) {
          this.openImageCarousel(found);
        }
      });
    };

    (window as any).openSearchingWorkModal = (workId: any) => {
      this.ngZone.run(() => {
        const found = this.findWorkById(workId);
        if (found) {
          this.openSearchingWork(found);
        } else if (workId) {
          this.selectedSearchWork = null;
          this.selectedSearchWorkCode = String(workId).trim();
          this.isSearchingWorkModalOpen = true;
        }
      });
    };
  }

  openSearchingWork(work: any): void {
    this.selectedSearchWork = work;
    const code = this.extractWorkCode(work);
    this.selectedSearchWorkCode = code || null;
    this.isSearchingWorkModalOpen = true;
  }

  closeSearchingWorkModal(): void {
    this.isSearchingWorkModalOpen = false;
    this.selectedSearchWork = null;
    this.selectedSearchWorkCode = null;
  }

  // openImageCarousel(work: any): void {
  //   this.selectedModalWork = work;

  //   const rawList: string[] = [];
  //   if (Array.isArray(work.images)) {
  //     work.images.forEach((img: any) => {
  //       const name = typeof img === 'string' ? img : (img?.imageName || img?.url || '');
  //       if (name) rawList.push(name);
  //     });
  //   } else if (typeof work.imageNames === 'string' && work.imageNames.trim()) {
  //     work.imageNames.split(',').forEach((s: string) => {
  //       if (s.trim()) rawList.push(s.trim());
  //     });
  //   }

  //   if (work.imageName && !rawList.includes(work.imageName)) {
  //     rawList.unshift(work.imageName);
  //   }

  //   this.carouselImages = rawList.map((fileName, i) => ({
  //     url: fileName.startsWith('http') ? fileName : `${this.imageBaseUrl}${fileName}`,
  //     caption: `${work.workName || 'Work'} — Image ${i + 1}`
  //   }));

  //   this.carouselIndex = 0;
  //   this.isImageModalOpen = true;
  // }

  openImageCarousel(work: any): void {
  this.selectedModalWork = work;
  this.carouselImages = [];
  this.progressImages = [];
  this.carouselIndex = 0;

  const workID = work?.work_Id ?? work?.workId ?? work?.work_id ?? work?.id;
  if (!workID) {
    this.toastr.warning('Work ID not found');
    return;
  }

  this.getimagefiles(workID, work);
}

getimagefiles(workID: any, work: any): void {
  try {
    this.spinner.show();
    this.api.GetProgressImageMongo(workID).subscribe(
      (res: any) => {
        this.imagedata = res;

        if (res && res.status) {
          this.loadProgressImages(res, work);
        } else if (Array.isArray(res) && res.length > 0) {
          if (res[0]?.status === false) {
            this.progressImages = [];
            this.carouselImages = [];
            this.toastr.warning(res[0]?.message || 'Images not found');
          } else {
            this.loadProgressImages(res[0], work);
          }
        } else {
          this.progressImages = [];
          this.carouselImages = [];
          this.toastr.warning(res?.message || 'Images not found');
        }

        this.spinner.hide();

        // Images milne par hi carousel modal open karein
        if (this.carouselImages.length > 0) {
          this.isImageModalOpen = true;
        }
      },
      (error) => {
        console.log('error=', JSON.stringify(error));
        this.progressImages = [];
        this.carouselImages = [];
        this.toastr.error(error?.error?.message || 'Images not found');
        this.spinner.hide();
      }
    );
  } catch (ex: any) {
    console.error('Exception:', ex.message);
    this.toastr.error('Something went wrong while loading images');
    this.spinner.hide();
  }
}

loadProgressImages(resWork: any, selectedWork?: any): void {
  this.progressImages = [];
  this.carouselImages = [];

  if (!resWork) {
    this.toastr.info('No image record found');
    return;
  }

  const base64Images = [
    resWork.image1,
    resWork.image2,
    resWork.image3,
    resWork.image4,
    resWork.image5
  ];

  this.progressImages = base64Images
    .filter((img: any) => {
      if (!img) return false;
      const cleanImg = String(img).trim().toUpperCase();
      return cleanImg !== '' && cleanImg !== 'NA' && cleanImg !== 'NULL' && cleanImg !== 'UNDEFINED';
    })
    .map((img: string) => {
      const trimmed = img.trim();
      if (trimmed.startsWith('data:image')) {
        return trimmed;
      }
      return `data:image/jpeg;base64,${trimmed}`;
    });

  // Carousel modal ke liye url + caption format me map karein
  const title = selectedWork?.workName || this.selectedModalWork?.workName || 'Work';
  this.carouselImages = this.progressImages.map((url, i) => ({
    url,
    caption: `${title} — Image ${i + 1}`
  }));

  if (this.progressImages.length === 0) {
    this.toastr.warning(resWork?.message || 'No progress images available');
  }
}

  closeImageModal(): void {
    this.isImageModalOpen = false;
    this.carouselImages = [];
    this.carouselIndex = 0;
    this.selectedModalWork = null;
  }

  prevImage(): void {
    if (this.carouselImages.length === 0) return;
    this.carouselIndex =
      (this.carouselIndex - 1 + this.carouselImages.length) % this.carouselImages.length;
  }

  nextImage(): void {
    if (this.carouselImages.length === 0) return;
    this.carouselIndex = (this.carouselIndex + 1) % this.carouselImages.length;
  }

  private initMapWithCgMask(): void {
    this.map = L.map('cg-leaflet-map', {
      center: [21.2787, 81.8661],
      zoom: 7,
      minZoom: 6,
      maxZoom: 16,
      attributionControl: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18
    }).addTo(this.map);

    this.markersLayer = L.layerGroup().addTo(this.map);

    const worldCoords: [number, number][] = [
      [-90, -180],
      [-90, 180],
      [90, 180],
      [90, -180],
      [-90, -180]
    ];

    this.http.get<any>('./assets/chhattisgarh.geojson').subscribe({
      next: (geo) => {
        this.cgGeoJsonData = geo;
        const rings = this.extractLatLngRings(geo);
        if (rings.length === 0) return;

        L.polygon([worldCoords, ...rings], {
          color: 'transparent',
          fillColor: '#ffffff',
          fillOpacity: 1,
          interactive: false
        }).addTo(this.map);

        const outlineLayer = L.polyline(rings, {
          color: '#000000',
          weight: 2.5,
          fill: false
        }).addTo(this.map);

        this.cgBounds = outlineLayer.getBounds();
        this.map.fitBounds(this.cgBounds, { padding: [20, 20] });
        this.map.setMaxBounds(this.cgBounds.pad(0.15));
        this.plotMarkers();
      },
      error: (err) => console.error('CG GeoJSON load error:', err)
    });
  }

  resetCgView(): void {
    if (this.map && this.cgBounds) {
      this.map.fitBounds(this.cgBounds, { padding: [20, 20] });
    }
  }

  focusWorkOnMap(work: any): void {
    this.selectedWork = work;
    const lat = parseFloat(work.latitude);
    const lng = parseFloat(work.longitude);
    if (!this.map || isNaN(lat) || isNaN(lng) || lat === 0 || lng === 0) return;

    this.map.setView([lat, lng], 12, { animate: true });
  }

  private extractLatLngRings(geo: any): [number, number][][] {
    const rings: [number, number][][] = [];
    const features = geo?.type === 'FeatureCollection' ? geo.features : [geo];

    const collectCoords = (coords: any, depth: number) => {
      if (!Array.isArray(coords)) return;
      if (depth === 0) {
        rings.push(coords.map((pt: number[]) => [pt[1], pt[0]] as [number, number]));
      } else {
        coords.forEach((child: any) => collectCoords(child, depth - 1));
      }
    };

    features?.forEach((f: any) => {
      const geom = f?.geometry;
      if (!geom?.coordinates) return;
      if (geom.type === 'Polygon') {
        collectCoords(geom.coordinates, 1);
      } else if (geom.type === 'MultiPolygon') {
        collectCoords(geom.coordinates, 2);
      }
    });

    return rings;
  }

  private isLatLngInsideGeoJson(lat: number, lng: number, geo: any): boolean {
    const features = geo?.type === 'FeatureCollection' ? geo.features : [geo];
    const rings: number[][][] = [];

    const collectRings = (coords: any, depth: number) => {
      if (!Array.isArray(coords)) return;
      if (depth === 0) {
        rings.push(coords);
      } else {
        coords.forEach((c: any) => collectRings(c, depth - 1));
      }
    };

    features?.forEach((f: any) => {
      const g = f?.geometry;
      if (!g?.coordinates) return;
      if (g.type === 'Polygon') collectRings(g.coordinates, 1);
      else if (g.type === 'MultiPolygon') collectRings(g.coordinates, 2);
    });

    const pointInRing = (x: number, y: number, ring: number[][]) => {
      let inside = false;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const xi = ring[i][0], yi = ring[i][1];
        const xj = ring[j][0], yj = ring[j][1];
        const intersect =
          yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    };

    return rings.some((ring) => pointInRing(lng, lat, ring));
  }

  onselect_mainscheme_data(event: any): void {
    const selectedScheme = this.mainscheme.find(
      (item: any) => item.mainSchemeID === this.mainSchemeID
    );
  }

  onGetDistrictsSelect(event: any, num: number): void {
    const selectedDistrict = this.GetDistrict.find(
      (item: any) => item.districT_ID === this.districT_ID
    );
  }

  getmain_scheme(): void {
    try {
      this.api.getMainScheme(this.isall).subscribe({
        next: (res: any) => {
          if (res && res.length > 0) {
            this.mainscheme = res.map((item: { mainSchemeID: any; name: any }) => ({
              mainSchemeID: item.mainSchemeID,
              name: item.name
            }));
          }
        },
        error: (err: any) => console.error(`API Error:: ${JSON.stringify(err)}`)
      });
    } catch (ex: any) {
      console.error(`API Error:: ${JSON.stringify(ex.message)}`);
    }
  }

  GetDistricts(): void {
    try {
      const roleName = localStorage.getItem('roleName');
      const rawDivId = roleName === 'Division' ? sessionStorage.getItem('divisionID') : '0';
      const parsedDivId = Number(rawDivId);
      const divParam: number =
        !isNaN(parsedDivId) && rawDivId !== null && rawDivId.trim() !== '' ? parsedDivId : 0;

      this.api.GetDistrict(false, divParam).subscribe({
        next: (res: any) => {
          if (res && res.length > 0) {
            this.GetDistrict = res;
          }
        },
        error: (error: any) => console.error(`API Error:: ${JSON.stringify(error)}`)
      });
    } catch (ex: any) {
      console.error(`API Error:: ${JSON.stringify(ex.message)}`);
    }
  }

  onShowClick(): void {
    this.fetchWorks();
  }



  onSearchChange(): void {
    const q = (this.searchText || '').trim().toLowerCase();
    if (!q) {
      this.filteredWorks = [...this.allWorks];
    } else {
      this.filteredWorks = this.allWorks.filter((w) => {
        const workName = String(w.workName || '').toLowerCase();
        const workId = String(w.work_Id || '').toLowerCase();
        const workCode = String(w.workCode || '').toLowerCase();
        const subEng = String(w.alloted_Sub_Enginner || '').toLowerCase();
        const dist = String(w.district || '').toLowerCase();
        return (
          workName.includes(q) ||
          workId.includes(q) ||
          workCode.includes(q) ||
          subEng.includes(q) ||
          dist.includes(q)
        );
      });
    }
    this.plotMarkers();
  }

  fetchWorks(): void {
    // debugger;
    this.spinner.show();
    const divId = this.Did ? encodeURIComponent(String(this.Did).trim()) : '0';
    const schemeId = this.mainSchemeID ? encodeURIComponent(String(this.mainSchemeID).trim()) : '0';
    const distId = this.districT_ID ? encodeURIComponent(String(this.districT_ID).trim()) : '0';

    const url = `https://cgmsc.gov.in/HIMIS_APIN/api/DetailProgress/V_WorkDetails?did=5001&divisionid=${divId}&districtid=${distId}&mainschemeid=${schemeId}&contractorid=0&ASAmount=0&isbelow20=0&fromdt=0&todt=0&work_id=0&subengid=0&aeid=0`;

    this.http.get<any[]>(url).subscribe({
      next: (res) => {
        this.allWorks = Array.isArray(res) ? res : [];
        this.filteredWorks = [...this.allWorks];
        this.selectedWork = null;
        this.plotMarkers();
        this.spinner.hide();
      },
      error: (err) => {
        console.error('V_WorkDetails error:', err);
        this.spinner.hide();
      }
    });
  }

  private plotMarkers(): void {
    if (!this.map || !this.markersLayer) return;
    this.markersLayer.clearLayers();
    this.plottedCount = 0;
    this.skippedCoordsCount = 0;

    const bounds: [number, number][] = [];

    const redIcon = L.divIcon({
      className: 'cg-building-marker',
      html: `
        <div style="
          width: 20px;
          height: 20px;
          background: #1e62f5;
          border: 1.5px solid #ffffff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 3px rgba(0,0,0,0.35);
        ">
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" fill="#ffffff" viewBox="0 0 16 16">
            <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293z"/>
          </svg>
        </div>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    this.filteredWorks.forEach((w) => {
      const lat = parseFloat(w.latitude);
      const lng = parseFloat(w.longitude);
      if (isNaN(lat) || isNaN(lng) || lat === 0 || lng === 0) {
        this.skippedCoordsCount++;
        return;
      }

      if (lat < 17.75 || lat > 24.15 || lng < 80.20 || lng > 84.45) {
        this.skippedCoordsCount++;
        return;
      }

      if (this.cgGeoJsonData && !this.isLatLngInsideGeoJson(lat, lng, this.cgGeoJsonData)) {
        this.skippedCoordsCount++;
        return;
      }

      this.plottedCount++;
      bounds.push([lat, lng]);

  

      const markerId = String(w.work_Id ?? w.workId ?? w.id ?? '');

      const imgHtml = w.imageName
        ? `<img src="${this.imageBaseUrl}${w.imageName}" style="width:100%;height:110px;object-fit:cover;border-radius:4px;margin-bottom:6px;" onerror="this.style.display='none'" />`
        : `<div style="font-size:11px;color:#666;margin-bottom:6px;">No Image</div>`;

      const hoverHtml = `
        <div style="width:220px;font-size:12px;line-height:1.4;box-sizing:border-box;">
          ${imgHtml}
          <div style="font-weight:700;margin-bottom:3px;">${w.workName || ''}</div>
          <div><b>ID:</b> ${w.work_Id || ''}</div>
          <div><b>District:</b> ${w.district || ''}</div>
          <div><b>Level:</b> ${w.progressLevel || ''}</div>
          <div style="margin-top:4px;font-size:11px;color:#1d4ed8;">Click pin for actions</div>
        </div>
      `;
    const isPublicRole = localStorage.getItem('roleName') === 'RunningWorkMap_Public';
const showDetailButtonHtml = isPublicRole
  ? ''
  : `
      <button
        type="button"
        onclick="window.openSearchingWorkModal('${markerId}')"
        style="display:block;box-sizing:border-box;width:100%;margin:0;padding:6px 8px;background:#111827;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;text-align:center;">
        Show Detail
      </button>
    `;

const popupHtml = `
  <div style="width:245px;font-size:12px;line-height:1.45;box-sizing:border-box;">
    ${imgHtml}
    <div style="font-weight:700;margin-bottom:4px;">${w.workName || ''}</div>
    <div><b>ID:</b> ${w.work_Id || ''}</div>
    <div><b>Sub Engineer:</b> ${w.alloted_Sub_Enginner || ''}</div>
    <div><b>District:</b> ${w.district || ''}</div>
    <div><b>Fund Scheme:</b> ${w.head || w.mainschemeid || ''}</div>
    <div><b>Progress Level:</b> ${w.progressLevel || ''} ${w.progress_Group ? `(${w.progress_Group})` : ''}</div>
    <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
      <button
        type="button"
        onclick="window.openWorkImageCarousel('${markerId}')"
        style="display:block;box-sizing:border-box;width:100%;margin:0;padding:6px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;text-align:center;">
        View Images
      </button>
      ${showDetailButtonHtml}
    </div>
  </div>
`;
      // const popupHtml = `
      //   <div style="width:245px;font-size:12px;line-height:1.45;box-sizing:border-box;">
      //     ${imgHtml}
      //     <div style="font-weight:700;margin-bottom:4px;">${w.workName || ''}</div>
      //     <div><b>ID:</b> ${w.work_Id || ''}</div>
      //     <div><b>Sub Engineer:</b> ${w.alloted_Sub_Enginner || ''}</div>
      //     <div><b>District:</b> ${w.district || ''}</div>
      //     <div><b>Fund Scheme:</b> ${w.head || w.mainschemeid || ''}</div>
      //     <div><b>Progress Level:</b> ${w.progressLevel || ''} ${w.progress_Group ? `(${w.progress_Group})` : ''}</div>
      //     <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
      //       <button
      //         type="button"
      //         onclick="window.openWorkImageCarousel('${markerId}')"
      //         style="display:block;box-sizing:border-box;width:100%;margin:0;padding:6px 8px;background:#1d4ed8;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;text-align:center;">
      //         View Images
      //       </button>
      //       <button
      //         type="button"
      //         onclick="window.openSearchingWorkModal('${markerId}')"
      //         style="display:block;box-sizing:border-box;width:100%;margin:0;padding:6px 8px;background:#111827;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;text-align:center;">
      //         Show Detail
      //       </button>
      //     </div>
      //   </div>
      // `;

      const marker = L.marker([lat, lng], { icon: redIcon });
      marker.bindTooltip(hoverHtml, { direction: 'top', sticky: true, opacity: 0.97 });
      marker.bindPopup(popupHtml, { maxWidth: 270 });
      marker.on('click', () => {
        this.ngZone.run(() => {
          this.selectedWork = w;
        });
      });
      marker.addTo(this.markersLayer);
    });

    if (bounds.length > 0 && !this.selectedWork) {
      this.map.fitBounds(bounds, { padding: [30, 30], maxZoom: 12 });
    }
  }
}