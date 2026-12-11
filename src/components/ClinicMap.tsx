import React, { useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { VeridianLogoMark } from './VetIllustrations';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

const ClinicMarkerWithInfo: React.FC = () => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setInfoOpen(false);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        onClick={handleMarkerClick}
        title={CLINIC_INFO.brandFull}
      >
        <div className="flex items-center gap-1.5 rounded-full bg-[#164E43] text-[#F8F6EF] px-3 py-1.5 shadow-lg border-2 border-[#D6E8A5]">
          <VeridianLogoMark className="w-4 h-4 text-[#D6E8A5]" />
          <span className="text-xs font-semibold tracking-tight whitespace-nowrap">
            Veridian Vet
          </span>
        </div>
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={260}>
          <div className="p-1 text-[#252D2B] font-sans">
            <p className="font-display font-bold text-sm text-[#164E43]">
              {CLINIC_INFO.brandFull}
            </p>
            <p className="text-xs text-[#252D2B]/80 mt-1 leading-relaxed">
              {CLINIC_INFO.address}
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#164E43] underline mt-2 hover:text-[#164E43]/80"
            >
              Get Directions
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const MapInnerViewport: React.FC = () => {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#E8F0E6] p-6 text-center">
        <MapPin className="w-8 h-8 text-[#164E43] mb-3" />
        <p className="font-display font-bold text-base text-[#164E43]">
          {CLINIC_INFO.brandFull}
        </p>
        <p className="text-sm text-[#252D2B]/80 mt-1 max-w-xs">{CLINIC_INFO.address}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC_INFO.address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#164E43] text-[#F8F6EF] px-4 py-2 text-xs font-semibold hover:bg-[#164E43]/90 transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={CLINIC_INFO.coordinates}
      defaultZoom={15}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <ClinicMarkerWithInfo />
    </GoogleMap>
  );
};

export const ClinicMap: React.FC = () => {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`;

  return (
    <div className="rounded-3xl overflow-hidden border border-[#E9E9E2] bg-white">
      <div className="h-[340px] md:h-[380px] w-full relative">
        {MAPS_API_KEY ? (
          <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="en" region="US">
            <MapInnerViewport />
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#E8F0E6] to-[#F8F6EF] p-8 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#164E43] text-[#D6E8A5] flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <p className="font-display font-bold text-lg text-[#164E43]">
              {CLINIC_INFO.brandFull}
            </p>
            <p className="text-sm text-[#252D2B]/80 mt-1.5 max-w-sm">
              {CLINIC_INFO.address}
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#164E43] text-[#F8F6EF] px-5 py-2.5 text-xs font-semibold tracking-wide hover:bg-[#164E43]/90 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Get Directions on Google Maps
            </a>
          </div>
        )}
      </div>

      <div className="px-6 py-4 bg-[#F8F6EF] border-t border-[#E9E9E2] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 text-xs text-[#252D2B]/80">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#164E43]" />
            Mon–Fri 8AM–8PM · Sat–Sun 9AM–6PM
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#164E43]" />
            Dedicated Parking & Calm Curbside Drop-off
          </span>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164E43] hover:underline whitespace-nowrap shrink-0"
        >
          <Navigation className="w-3.5 h-3.5" />
          Directions
        </a>
      </div>
    </div>
  );
};
