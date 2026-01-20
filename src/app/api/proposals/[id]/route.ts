import { NextRequest, NextResponse } from 'next/server';
import { Proposal } from '@/types';

/**
 * GET /api/proposals/:id
 * Fetch complete Proposal with guest and listing
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const proposalId = params.id;

    // TODO: Replace with actual database query
    // This is a placeholder that would connect to your database
    const proposal = await fetchProposalFromDatabase(proposalId);

    if (!proposal) {
      return NextResponse.json(
        { error: 'Proposal not found' },
        { status: 404 }
      );
    }

    // Check user authorization
    // TODO: Implement actual authorization check
    // const user = await getCurrentUser(request);
    // if (!user || !user.isCorporate) {
    //   return NextResponse.json(
    //     { error: 'Unauthorized' },
    //     { status: 403 }
    //   );
    // }

    return NextResponse.json({
      proposal,
      success: true,
    });
  } catch (error) {
    console.error('Error fetching proposal:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Fetch proposal from database
 * TODO: Implement actual database connection
 */
async function fetchProposalFromDatabase(id: string): Promise<Proposal | null> {
  // MOCK DATA for preview/testing
  // TODO: Replace with actual database query in production

  const mockProposal: Proposal = {
    id: id,
    creation_date: new Date('2026-01-15'),
    modified_date: new Date('2026-01-18'),
    status: 'under_review',
    status_display: 'Under Review',
    guest: {
      id: 'guest-001',
      name_first: 'John',
      name_last: 'Doe',
      email: 'john.doe@example.com',
      phone_number: '+1 (555) 123-4567',
      profile_photo: 'https://i.pravatar.cc/150?img=12',
    },
    listing: {
      id: 'listing-001',
      name: 'Cozy Studio in Manhattan',
      rental_type: 'Studio',
      location: '123 West 42nd Street, New York, NY 10036',
      borough: 'Manhattan',
      features_photos: [
        { id: 'photo-1', photo: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800' },
        { id: 'photo-2', photo: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800' },
      ],
      default_min_nights: 7,
      max_nights: 30,
      price_per_stay: 1200,
      host: {
        id: 'host-001',
        name_first: 'Jane',
        email: 'jane.host@example.com',
        response_rate: 95,
        average_response_time: 2,
      },
      latitude: 40.7580,
      longitude: -73.9855,
    },
    move_in_range: {
      start: new Date('2026-02-01'),
      end: new Date('2026-02-08'),
    },
    move_in_requested_date: new Date('2026-02-01'),
    nights_selected: 7,
    duration: 7,
    listing_start_date: new Date('2026-02-01'),
    listing_end_date: new Date('2026-02-08'),
  };

  return mockProposal;
}
