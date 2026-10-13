import React, { useState } from 'react';
import styled from 'styled-components';
import { usePhotos } from '../common/PhotoContext';
import { FiUploadCloud, FiX, FiCheck, FiTrash2, FiCamera } from 'react-icons/fi';

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(16px);
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const ModalContent = styled.div`
  background: var(--bg-card, #0f0f0f);
  color: var(--text-primary, #ffffff);
  border: 1px solid var(--border-highlight, rgba(255, 255, 255, 0.25));
  width: 100%;
  max-width: 840px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 36px;
  position: relative;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);

  @media (max-width: 640px) {
    padding: 24px 16px;
  }
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: transparent;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.15));
  color: var(--text-primary, #ffffff);
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.2s;

  &:hover {
    border-color: var(--highlight, #fff);
    background: var(--highlight, #fff);
    color: var(--inv-highlight, #000);
  }
`;

const ModalHeader = styled.div`
  margin-bottom: 28px;
`;

const ModalTitle = styled.h3`
  font-family: 'Syne', sans-serif;
  font-size: 1.6rem;
  font-weight: 700;
  text-transform: uppercase;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ModalSub = styled.p`
  font-family: 'Rubik', sans-serif;
  font-size: 0.95rem;
  color: var(--text-muted, #888888);
  margin: 0;
  line-height: 1.5;
`;

const GlobalDropzone = styled.label`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 2px dashed var(--border-highlight, rgba(255, 255, 255, 0.3));
  background: rgba(255, 255, 255, 0.02);
  padding: 32px 20px;
  margin-bottom: 32px;
  cursor: pointer;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    border-color: var(--highlight, #ffffff);
    background: rgba(255, 255, 255, 0.05);
  }

  input {
    display: none;
  }
`;

const DropText = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  text-transform: uppercase;
`;

const DropSub = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: var(--text-muted, #888);
`;

const SlotsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const SlotCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.12));
  padding: 16px;
  display: flex;
  gap: 16px;
  align-items: center;
`;

const SlotPreview = styled.div`
  width: 76px;
  height: 96px;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.15));
  overflow: hidden;
  background: #000;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(100%);
  }
`;

const SlotInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const SlotTitle = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  text-transform: uppercase;
`;

const SlotBadge = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.68rem;
  color: var(--text-muted, #888);
`;

const SlotActions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 4px;
`;

const UploadSmallBtn = styled.label`
  background: var(--highlight, #ffffff);
  color: var(--inv-highlight, #080808);
  font-family: 'Roboto Mono', monospace;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 5px 10px;
  cursor: pointer;
  border-radius: 2px;
  display: inline-flex;
  align-items: center;
  gap: 4px;

  input {
    display: none;
  }
`;

const ResetBtn = styled.button`
  background: transparent;
  color: #ff6666;
  border: 1px solid rgba(255, 100, 100, 0.3);
  padding: 5px 8px;
  cursor: pointer;
  border-radius: 2px;
  font-size: 0.75rem;

  &:hover {
    background: rgba(255, 100, 100, 0.1);
  }
`;

const slotsConfig = [
  { key: 'hero', name: '01. Gouttes d’eau (2.jpg)', role: 'Photo Hero Principal & Gros Plan', defaultFilename: '2.jpg' },
  { key: 'car', name: '02. Nuit en Voiture (1.jpg)', role: 'Photo Nocturne & Ambiance Urbaine', defaultFilename: '1.jpg' },
  { key: 'suit', name: '03. Costume & Cravate (3.png)', role: 'Photo Formelle & À Propos', defaultFilename: '3.png' },
  { key: 'wet', name: '04. Regard Cheveux Mouillés (4.png)', role: 'Photo Artistique & Galerie', defaultFilename: '4.png' },
];

const PhotoStudioModal = ({ isOpen, onClose }) => {
  const { photos, savePhoto, removePhoto, getPhotoSrc } = usePhotos();
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleFiles = (files) => {
    Array.from(files).forEach((file) => {
      const fileName = file.name.toLowerCase();
      let targetSlot = 'hero';

      if (fileName.includes('2') || fileName.includes('goutte') || fileName.includes('hero')) {
        targetSlot = 'hero';
      } else if (fileName.includes('1') || fileName.includes('car') || fileName.includes('voiture')) {
        targetSlot = 'car';
      } else if (fileName.includes('3') || fileName.includes('suit') || fileName.includes('costume')) {
        targetSlot = 'suit';
      } else if (fileName.includes('4') || fileName.includes('wet') || fileName.includes('mouille')) {
        targetSlot = 'wet';
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        savePhoto(targetSlot, e.target.result);
        setSuccessMsg(`Photo "${file.name}" assignée avec succès !`);
        setTimeout(() => setSuccessMsg(''), 3000);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSingleSlot = (slot, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      savePhoto(slot, e.target.result);
      setSuccessMsg(`Image enregistrée pour ce slot !`);
      setTimeout(() => setSuccessMsg(''), 3000);
    };
    reader.readAsDataURL(file);
  };

  return (
    <ModalBackdrop onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseBtn onClick={onClose} aria-label="Fermer le studio photos">
          <FiX />
        </CloseBtn>

        <ModalHeader>
          <ModalTitle>
            <FiCamera />
            <span>Studio Photos & Gestionnaire de Portraits</span>
          </ModalTitle>
          <ModalSub>
            Glissez vos 4 photos (<strong>2.jpg</strong>, <strong>1.jpg</strong>, <strong>3.png</strong>, <strong>4.png</strong>) ou sélectionnez-les pour les afficher instantanément partout sur le site (Hero, Galerie 3D, À Propos, Contact).
          </ModalSub>
        </ModalHeader>

        <GlobalDropzone>
          <FiUploadCloud size={32} />
          <DropText>Glissez vos fichiers ici ou cliquez pour parcourir</DropText>
          <DropSub>Sélectionnez les 4 photos simultanément (JPG, PNG)</DropSub>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </GlobalDropzone>

        {successMsg && (
          <div style={{ padding: '10px 16px', background: 'rgba(255,255,255,0.1)', border: '1px solid #fff', marginBottom: '20px', fontFamily: 'Roboto Mono', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FiCheck />
            <span>{successMsg}</span>
          </div>
        )}

        <SlotsGrid>
          {slotsConfig.map((slot) => {
            const hasCustom = !!photos[slot.key];
            return (
              <SlotCard key={slot.key}>
                <SlotPreview>
                  <img src={getPhotoSrc(slot.key)} alt={slot.name} />
                </SlotPreview>
                <SlotInfo>
                  <SlotTitle>{slot.name}</SlotTitle>
                  <SlotBadge>{slot.role}</SlotBadge>
                  <SlotActions>
                    <UploadSmallBtn>
                      <span>{hasCustom ? 'Remplacer' : 'Choisir fichier'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleSingleSlot(slot.key, e.target.files[0])}
                      />
                    </UploadSmallBtn>
                    {hasCustom && (
                      <ResetBtn onClick={() => removePhoto(slot.key)} title="Rétablir photo par défaut">
                        <FiTrash2 />
                      </ResetBtn>
                    )}
                  </SlotActions>
                </SlotInfo>
              </SlotCard>
            );
          })}
        </SlotsGrid>
      </ModalContent>
    </ModalBackdrop>
  );
};

export default PhotoStudioModal;
