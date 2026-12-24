import { db } from './db.js';

export const User = db.orm.public.User;
export const Role = db.orm.public.Role;
export const RefreshToken = db.orm.public.RefreshToken;


// Service catalogue
export const Service = db.orm.public.Service;
export const Country = db.orm.public.Country;
export const ServiceCountry = db.orm.public.ServiceCountry;

// Supplier
export const Supplier = db.orm.public.Supplier;
export const SupplierService = db.orm.public.SupplierService;

// Pricig 
export const ExchangeRate = db.orm.public.ExchangeRate;
export const PricingRule = db.orm.public.PricingRule;
export const PriceHistory = db.orm.public.PriceHistory;

// Wallet management
export const Wallet = db.orm.public.Wallet;
export const WalletTransaction = db.orm.public.WalletTransaction
export const Payment = db.orm.public.Payment;

// Orders
export const Order = db.orm.public.Order;

// Virtual numbers
export const VirtualNumber = db.orm.VirtualNumber
export const SMSMessage = db.orm.SMSMessage


