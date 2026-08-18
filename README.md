# Netflix Clone — Upgraded

Pixel-tighter Netflix-style UI with Firebase Auth, Google OAuth, profiles, snacks + COD, and AI food subtitle popups.

## Features

### Auth
- Email / password (Firebase)
- **Sign in with Google** (Firebase Google provider)
- **Forgot Password** modal → sends real reset email via Firebase
- Plan selection (Mobile / Basic / Standard / Premium) with feature lists

### Profiles
- Multi-profile picker (Adult / Kids / Guest style)
- Create, edit name & avatar, **Delete profile**

### Browse & Playback
- Real TMDB posters, hover cards with Play / My List / Info
- YouTube trailer embed on movie page
- Clean player controls (no overlap)

### Snacks (E-commerce)
- Cart drawer, checkout
- Payment: Card / **UPI** / **Cash on Delivery (COD)**

### AI Food Recognition (mock)
- While watching, simulated subtitles are scanned for food keywords
- Toast appears: “Craving Pizza? Delivery in ~28 mins”
- **Order Now** pre-fills cart and opens Snacks

## Setup Firebase

1. Create project at https://console.firebase.google.com  
2. Enable **Authentication → Email/Password**  
3. Enable **Authentication → Google**  
4. Add a Web app and copy config into `js/firebase.js`  
5. In Google Cloud Console (linked to Firebase), add your domain (e.g. `localhost`) to authorized domains  

Serve with Live Server or:
```bash
npx serve .
```

## Structure
```
index.html, login.html, signup.html, profile.html
browse.html, search.html, mylist.html, movie.html
popcorn.html, payment.html, order-success.html
css/   js/
```

Demo project for learning — not affiliated with Netflix.
