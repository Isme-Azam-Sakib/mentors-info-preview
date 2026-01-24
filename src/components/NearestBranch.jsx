"use client";
import React, { useState, useEffect } from "react";
import SvgIcon from "./SvgIcon.jsx";

const NearestBranch = ({ dhakaBranches, otherBranches, overseasBranches }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState('unknown');

  const checkLocationPermission = async () => {
    if ('permissions' in navigator) {
      try {
        const result = await navigator.permissions.query({ name: 'geolocation' });
        return result.state;
      } catch (error) {
        console.log('Permission API not supported');
        return 'unknown';
      }
    }
    return 'unknown';
  };

  const getBrowserInstructions = () => {
    const userAgent = navigator.userAgent.toLowerCase();
    if (userAgent.includes('chrome')) {
      return 'In Chrome: Click the lock icon in the address bar → Location → Allow';
    } else if (userAgent.includes('firefox')) {
      return 'In Firefox: Click the shield icon in the address bar → Location → Allow';
    } else if (userAgent.includes('safari')) {
      return 'In Safari: Go to Preferences → Websites → Location → Allow for this website';
    } else if (userAgent.includes('edge')) {
      return 'In Edge: Click the lock icon in the address bar → Location → Allow';
    } else {
      return 'Please check your browser settings to enable location permissions for this site.';
    }
  };

  const requestLocationPermission = async () => {
    const permissionState = await checkLocationPermission();

    if (permissionState === 'denied') {
      const browserInstructions = getBrowserInstructions();
      alert(`Location permission was previously denied. ${browserInstructions}`);
      return false;
    }

    return true;
  };

  useEffect(() => {
    checkLocationPermission().then(status => {
      setPermissionStatus(status);
    });
  }, []);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const extractCoordinatesFromMapUrl = (mapUrl) => {
    if (!mapUrl) return null;

    const patterns = [
      /@(-?\d+\.?\d*),(-?\d+\.?\d*)/,
      /q=(-?\d+\.?\d*),(-?\d+\.?\d*)/,
      /ll=(-?\d+\.?\d*),(-?\d+\.?\d*)/,
      /query=(-?\d+\.?\d*),(-?\d+\.?\d*)/
    ];

    for (const pattern of patterns) {
      const match = mapUrl.match(pattern);
      if (match) {
        return {
          lat: parseFloat(match[1]),
          lng: parseFloat(match[2])
        };
      }
    }

    return null;
  };

  const getAllBranches = () => {
    const allBranches = [];

    const addBranches = (branches, type) => {
      if (branches && Array.isArray(branches)) {
        branches.forEach(branch => {
          if (branch?.is_active !== false && branch?.map_url) {
            const coords = extractCoordinatesFromMapUrl(branch.map_url);
            if (coords) {
              allBranches.push({
                ...branch,
                type,
                coordinates: coords
              });
            }
          }
        });
      }
    };

    addBranches(dhakaBranches, 'dhaka');
    addBranches(otherBranches, 'other');
    addBranches(overseasBranches, 'overseas');

    return allBranches;
  };


  const findNearestBranch = async () => {
    setIsLoading(true);

    try {
      if (!navigator.geolocation) {
        alert('Geolocation is not supported by this browser.');
        return;
      }

      // Check and request permission first
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        setIsLoading(false);
        return;
      }

      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000
        });
      });

      const userLat = position.coords.latitude;
      const userLng = position.coords.longitude;

      const allBranches = getAllBranches();

      if (allBranches.length === 0) {
        alert('No branch locations found.');
        return;
      }

      let nearestBranch = null;
      let minDistance = Infinity;

      allBranches.forEach(branch => {
        const distance = calculateDistance(
          userLat,
          userLng,
          branch.coordinates.lat,
          branch.coordinates.lng
        );

        if (distance < minDistance) {
          minDistance = distance;
          nearestBranch = branch;
        }
      });

      if (nearestBranch) {
        scrollToBranch(nearestBranch);
      }

    } catch (error) {
      console.error('Error finding nearest branch:', error);
      console.log('Error code:', error.code);
      console.log('Error message:', error.message);

      if (error.code === 1) { // PERMISSION_DENIED
        setPermissionStatus('denied');
        const browserInstructions = getBrowserInstructions();
        alert(`Location permission denied. To find your nearest branch, please allow location access:\n\n${browserInstructions}`);
      } else if (error.code === 2) { // POSITION_UNAVAILABLE
        alert('Location information is unavailable. Please enable GPS/location services on your device and try again.');
      } else if (error.code === 3) { // TIMEOUT
        alert('Location request timed out. Please check your internet connection and try again.');
      } else if (!navigator.geolocation) {
        alert('Geolocation is not supported by this browser. Please try using a modern browser like Chrome, Firefox, or Safari.');
      } else if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
        alert('Location services require a secure connection (HTTPS). Please ensure you\'re accessing the site securely.');
      } else {
        alert('Unable to get your location. Please check your browser permissions and device location settings.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToBranch = (branch) => {
    const branchCards = document.querySelectorAll('[data-branch-id]');
    let targetCard = null;

    branchCards.forEach(card => {
      if (card.getAttribute('data-branch-id') === branch.id?.toString()) {
        targetCard = card;
      }
    });

    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      targetCard.style.animation = 'pulseAccentShadow 2s ease-in-out 3';

      setTimeout(() => {
        targetCard.style.animation = '';
      }, 6000);
    }
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="bg-bgsecondary max-w-7xl mx-auto px-4 text-center py-16 rounded-[50px] lg:px-2 xl:px-0">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex items-center space-x-4">
            <SvgIcon src="/images/icons/locate.svg" alt="Location" className="w-24 h-24 text-accent" />
          </div>

          <p className="text-bodyText2 text-lg leading-tight">Not sure which branch to consider?</p>

          <h2 className="text-3xl md:text-4xl font-bold text-headingcolor mb-6">
            Find a branch closest to you
          </h2>

          <button
            onClick={findNearestBranch}
            disabled={isLoading}
            className="group bg-white hover:bg-gray-50 text-headingcolor font-semibold px-8 py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3"
          >
            <span>
              {isLoading ? 'Finding...' :
               permissionStatus === 'denied' ? 'Enable Location' :
               'Show Me'}
            </span>
            <i className={`fi ${permissionStatus === 'denied' ? 'fi-sr-settings' : 'fi-sr-visit'} text-headingcolor hover:text-accent text-xl transition-all duration-300`}></i>
          </button>

          {permissionStatus === 'denied' && (
            <p className="text-sm text-red-600 mt-2">
              Location permission is required to find your nearest branch.
              Click the button above to learn how to enable it.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default NearestBranch;