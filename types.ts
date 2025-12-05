import React from 'react';

export enum ModalType {
  NONE = 'NONE',
  SELL = 'SELL',
  PARTNER = 'PARTNER'
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface DeviceModel {
  id: string;
  name: string;
  basePrice: number;
}

export interface TradeInData {
  model: string;
  storage: string;
  condition: string;
  kit: string;
  estimatedPrice: string;
}