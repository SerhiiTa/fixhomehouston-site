# Intelfix Telegram notifications

Approved 2026-12-13. POST /api/notifications/intelfix/ sends a notification through the existing HomeFix Telegram bot/chat. It does not call submitLead, sendToCrm or any WRA API. Existing HomeFix submission behavior is unchanged.

Intelfix invokes this route only after confirmed WRA persistence, using a durable once-attempted marker. Telegram is optional: uncertain outcomes are not automatically resent, and a failed alert does not undo the saved CRM lead. This is not guaranteed exactly-once Telegram delivery.

Authorization: HMAC-SHA256 over timestamp + '.' + exact JSON body, using INTELFIX_NOTIFICATION_SECRET in both deployments. Headers: x-intelfix-timestamp (milliseconds), x-intelfix-signature (hex). Reject timestamps outside 60 seconds and bodies over 8192 bytes. No Telegram token is exported, copied or returned. The endpoint fixes the destination and Intelfix attribution. Request signatures are short-lived, not durable one-time nonces; sender-side Durable Object state prevents normal retry duplicates.

Tests: three notification-handler tests and existing CRM/MCP/OpenAPI checks passed. Intelfix relay tests verify signature compatibility, CRM-before-notification ordering and repeated-request suppression. Both production builds passed.

Deploy HomeFix first, then Intelfix. Rollback by disabling the Intelfix relay secret or restoring its prior Worker; existing CRM delivery remains independent. Never reset Durable Object delivery markers to retry uncertain notifications.
