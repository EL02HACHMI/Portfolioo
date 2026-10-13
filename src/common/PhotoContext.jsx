import React, { createContext, useContext, useState, useEffect } from 'react';
import luxeMe from '../images/luxeMe.jpg';
import photo from '../images/photo.jpeg';
import contact1 from '../images/contact1.jpg';
import Me from '../images/Me.png';
import CartoonMe from '../images/CartoonMe.jpg';

const PhotoContext = createContext();

export const usePhotos = () => useContext(PhotoContext);

export const PhotoProvider = ({ children }) => {
  const [photos, setPhotos] = useState(() => {
    try {
      return {
        hero: localStorage.getItem('user_photo_hero') || null,
        car: localStorage.getItem('user_photo_car') || null,
        suit: localStorage.getItem('user_photo_suit') || null,
        wet: localStorage.getItem('user_photo_wet') || null,
      };
    } catch {
      return { hero: null, car: null, suit: null, wet: null };
    }
  });

  const savePhoto = (slot, dataUrl) => {
    setPhotos((prev) => {
      const updated = { ...prev, [slot]: dataUrl };
      try {
        localStorage.setItem(`user_photo_${slot}`, dataUrl);
      } catch (e) {
        console.warn('LocalStorage quota reached, storing in memory only', e);
      }
      return updated;
    });
  };

  const removePhoto = (slot) => {
    setPhotos((prev) => {
      const updated = { ...prev, [slot]: null };
      try {
        localStorage.removeItem(`user_photo_${slot}`);
      } catch {}
      return updated;
    });
  };

  // Helper to return either user uploaded photo, public file path, or bundled asset fallback
  const getPhotoSrc = (slot) => {
    if (photos[slot]) return photos[slot];

    switch (slot) {
      case 'hero': // 2.jpg
        return luxeMe;
      case 'car': // 1.jpg
        return contact1;
      case 'suit': // 3.png
        return photo;
      case 'wet': // 4.png
        return CartoonMe;
      case 'avatar': // Me.png
        return Me;
      default:
        return luxeMe;
    }
  };

  return (
    <PhotoContext.Provider value={{ photos, savePhoto, removePhoto, getPhotoSrc }}>
      {children}
    </PhotoContext.Provider>
  );
};
