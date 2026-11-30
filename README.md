# Fairty 🎉⚖️

**Everyone brings one thing. Everyone pays the same.**

Fairty is a party-planning app for college hosts. The host makes the list, guests privately pick their top 3 things to bring (or tap "I'm easy"), and Fairty hands out parts evenly. After the party, everyone logs what they spent, and Fairty works out the fewest payments so everyone pays the same share.

## Core features
- **Onboarding:** a 3-screen intro, then name and Venmo setup
- **Parties home** with filters (All, Needs action, Hosting, Attending, Upcoming, Past) and search, plus 6 pre-loaded parties
- **Plan a party:** 5 templates (Tailgate, Friendsgiving, Birthday, Game night, Potluck), details, guest list, and an editable list with a check against your per-person budget
- **Invite:** one link or code for the group chat
- **Private picks:** each guest picks their top 3, or taps "I'm easy"
- **Fair assignment:** round-robin with rotating order, so everyone gets the same number of parts
- **Nudges** for guests who haven't picked
- **Your part:** accept it, request a swap, or log what you spent (with a receipt photo)
- **Settle up:** an equal share for everyone, the fewest payments, Venmo pay and request, mark as paid
- **Profile:** stats and settings

## Updated from user interview feedback
- **No download for guests:** they join from the group-chat link or a code (Join tab, try `SWEATER`)
- **Auto payment reminders** and "Remind everyone," because hosts said friends are stingy about paying back
- **Venmo requests** built into settle up, so the host doesn't have to send 15 separate requests

## Run it
It's a static site with no build step. Open `index.html`, or deploy the folder to Netlify (`netlify.toml` is included).

Demo data is saved in your browser. To start over, go to Profile → Reset demo data.
