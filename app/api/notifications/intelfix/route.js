import { sendTelegram } from '@/lib/lead';
import { notifyIntelfix } from '@/lib/intelfix-notification';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 15;

export function POST(request) {
  return notifyIntelfix(request, { env: process.env, telegram: sendTelegram });
}
