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
    let permissionStatusObj = null;

    const setupPermissionListener = async () => {
      const status = await checkLocationPermission();
      setPermissionStatus(status);

      if ('permissions' in navigator) {
        try {
          permissionStatusObj = await navigator.permissions.query({ name: 'geolocation' });
          permissionStatusObj.onchange = () => {
            setPermissionStatus(permissionStatusObj.state);
          };
        } catch (error) {
          console.error("Error setting up permission listener:", error);
        }
      }
    };

    setupPermissionListener();

    return () => {
      if (permissionStatusObj) {
        permissionStatusObj.onchange = null;
      }
    };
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

      // Update status to granted on success
      setPermissionStatus('granted');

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
    <div className="max-w-7xl mx-auto px-2 my-20">
      <div className="bg-[#F4F4F4] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-8 md:py-10 rounded-[50px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
            <div className="flex-shrink-0">
              <SvgIcon src="/images/icons/locate.svg" alt="Location" className="w-16 h-16 md:w-20 md:h-20 text-accent" />
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-bodyText text-sm sm:text-base font-medium">Not sure which branch to consider?</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-headingcolor">
                Find a branch closest to you
              </h2>
            </div>
          </div>

          <div className="flex-shrink-0">
            <button
              onClick={findNearestBranch}
              disabled={isLoading}
              className="group bg-white hover:bg-gray-50 text-headingcolor font-bold px-6 py-3 md:px-8 md:py-4 rounded-[20px] shadow-sm hover:shadow-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 border border-gray-200"
            >
              <span className="text-base md:text-lg">
                {isLoading ? 'Finding...' :
                  permissionStatus === 'denied' ? 'Enable Location' :
                    permissionStatus === 'granted' ? 'Find Closest Branch' :
                      'Show Me'}
              </span>
              <i className={`fi ${permissionStatus === 'denied' ? 'fi-sr-settings' : 'fi-sr-visit'} text-headingcolor text-lg md:text-xl pt-1`}></i>
            </button>
          </div>

        </div>

        {permissionStatus === 'denied' && (
          <div className="text-center mt-4">
            <p className="text-sm text-red-600">
              Location permission is required to find your nearest branch.
              Click the button above to learn how to enable it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NearestBranch;
