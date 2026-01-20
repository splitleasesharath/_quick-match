// User / Profile Entity
export interface User {
  id: string;
  name_first: string;
  name_last?: string;
  profile_photo?: string;
  email: string;
  phone_number?: string;
  response_rate?: number;
  average_response_time?: number;
}

// Photo Entity
export interface Photo {
  id: string;
  photo: string;
  order?: number;
}

// Listing Entity
export interface Listing {
  id: string;
  name: string;
  rental_type: string;
  location: string;
  borough: string;
  features_photos: Photo[];
  default_min_nights: number;
  max_nights?: number;
  price_per_stay: number;
  previous_price?: number;
  host: User;
  latitude?: number;
  longitude?: number;
  availability?: DateRange[];
}

// Proposal Status Options
export type ProposalStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'under_review'
  | 'expired';

export interface ProposalStatusOption {
  value: ProposalStatus;
  display: string;
}

// Date Range
export interface DateRange {
  start: Date;
  end: Date;
}

// Proposal Entity
export interface Proposal {
  id: string;
  creation_date: Date;
  modified_date: Date;
  status: ProposalStatus;
  status_display: string;
  guest: User;
  listing: Listing;
  move_in_range: DateRange;
  move_in_requested_date: Date;
  nights_selected: number;
  duration: number;
  listing_start_date: Date;
  listing_end_date: Date;
}

// Match Heuristics
export interface MatchHeuristics {
  price_drop: boolean;
  responsive_landlord: boolean;
  duration_match: boolean;
  seven_nights_possible: boolean;
  close_in_price: boolean;
  overlapping_nights: boolean;
  interesting_borough: boolean;
}

// Candidate Listing with Match Heuristics
export interface CandidateListing extends Listing {
  match_heuristics: MatchHeuristics;
  match_score: number;
}

// Proposal Choice
export interface ProposalChoice {
  id: string;
  proposal_id: string;
  listing_id: string;
  listing: Listing;
  selected_at: Date;
  notes?: string;
}

// Filter State
export interface FilterState {
  same_borough: boolean;
  min_nights_six: boolean;
  search_text: string;
  qa_robert: boolean;
  qa_frederick: boolean;
  qa_igor: boolean;
}

// API Response Types
export interface ProposalResponse {
  proposal: Proposal;
  total_matches: number;
}

export interface CandidateListingsResponse {
  listings: CandidateListing[];
  total_count: number;
}

export interface ProposalChoiceResponse {
  choice: ProposalChoice;
  success: boolean;
  message?: string;
}

// Search Parameters
export interface ListingSearchParams {
  proposal_id: string;
  same_borough?: boolean;
  min_nights?: number;
  search_text?: string;
  page?: number;
  limit?: number;
}
