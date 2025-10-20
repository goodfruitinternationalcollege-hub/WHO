Wholeness Parlour — Static HTML/CSS/JS build (Option A)

How to use:
1. Unzip the package and open `index.html` in your browser (modern Chrome/Edge/Firefox).
2. This build is a fully client-side MVP:
   - Products, orders, admin data are stored in browser localStorage for demo/editing.
   - Admin dashboard (admin.html) allows creating/editing/deleting products; changes persist in localStorage.
   - Auth is demo-only (localStorage) and for production should be replaced by Firebase Auth.
3. Paystack & SendGrid hooks:
   - The UI contains placeholders/hooks where you can plug Paystack inline JS or server APIs.
   - For live payments, integrate Paystack initialize & verify endpoints and update checkout flow.
4. To reset demo data: in browser devtools, run `localStorage.removeItem('wp_static_v1')` and `localStorage.removeItem('wp_cart')`.

Next steps I can do for you (pick any/all):
- Wire Firebase Auth + Firestore + Storage (we will migrate localStorage data to Firestore and make admin real).
- Implement Paystack checkout with server-side verification (I will provide server code and deploy).
- Integrate SendGrid for real transactional emails on sign-up and order completion.
- Deploy this static site to Vercel or Firebase Hosting and connect server APIs.
