import { NextRequest, NextResponse } from 'next/server';
import { ProposalChoice } from '@/types';

/**
 * POST /api/proposals/:id/choice
 * Create or update ProposalChoice record
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const proposalId = params.id;
    const body = await request.json();
    const { listing_id, notes } = body;

    if (!listing_id) {
      return NextResponse.json(
        { error: 'listing_id is required' },
        { status: 400 }
      );
    }

    // TODO: Check user authorization
    // const user = await getCurrentUser(request);
    // if (!user || !user.isCorporate) {
    //   return NextResponse.json(
    //     { error: 'Unauthorized' },
    //     { status: 403 }
    //   );
    // }

    // Create or update proposal choice
    const choice = await createProposalChoice({
      proposal_id: proposalId,
      listing_id,
      notes,
    });

    // TODO: Trigger notification workflows
    // await triggerNotificationWorkflows(choice);

    // Log selection event for analytics
    await logSelectionEvent(proposalId, listing_id);

    return NextResponse.json({
      choice,
      success: true,
      message: 'Proposal choice saved successfully',
    });
  } catch (error) {
    console.error('Error creating proposal choice:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Create or update proposal choice in database
 * TODO: Implement actual database operation
 */
async function createProposalChoice(data: {
  proposal_id: string;
  listing_id: string;
  notes?: string;
}): Promise<ProposalChoice> {
  // Placeholder - implement database query
  // Example using Supabase:
  // const { data: choice, error } = await supabase
  //   .from('proposal_choices')
  //   .upsert({
  //     proposal_id: data.proposal_id,
  //     listing_id: data.listing_id,
  //     notes: data.notes,
  //     selected_at: new Date().toISOString(),
  //   })
  //   .select(`
  //     *,
  //     listing:listings!listing_id(*)
  //   `)
  //   .single();
  //
  // if (error) throw error;
  // return choice;

  return {
    id: 'placeholder',
    proposal_id: data.proposal_id,
    listing_id: data.listing_id,
    listing: {} as any,
    selected_at: new Date(),
    notes: data.notes,
  };
}

/**
 * Log selection event for analytics
 * TODO: Implement actual analytics logging
 */
async function logSelectionEvent(
  proposalId: string,
  listingId: string
): Promise<void> {
  // Implement analytics logging
  console.log('Selection event:', { proposalId, listingId });
}
