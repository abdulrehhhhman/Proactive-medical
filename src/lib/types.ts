export interface BedRequest {
  id: string;
  created_at: string;
  full_name: string;
  phone: string;
  email: string;
  gender: string;
  current_city: string;
  in_treatment: boolean;
  move_in_date: string;
  insurance: string;
  referral_source: string;
  comments: string;
}

export interface Waitlist {
  id: string;
  created_at: string;
  full_name: string;
  phone: string;
  email: string;
  notes: string;
}

export interface Referral {
  id: string;
  created_at: string;
  partner_name: string;
  organization: string;
  partner_phone: string;
  partner_email: string;
  client_info: string;
  message: string;
}

export interface ContactMessage {
  id: string;
  created_at: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}
