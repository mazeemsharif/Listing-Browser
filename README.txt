CAMPUSMART - LECTURE 6 ACTIVITY

This folder contains the source files for the completed Listing Browser activity.

HOW TO USE
1. Open your existing Next.js project.
2. Copy the src folder from this package into your project, merging folders if prompted.
3. If you already have a src/app/globals.css, you can replace it with this version or merge its styles.
4. Make sure your project uses React 19 and a Next.js version that supports the App Router.
5. Run:
     npm install
     npm run dev
6. Open http://localhost:3000

ACTIVITY FEATURES
- Search filtering debounced by 300 ms, with a Searching... status.
- Global SavedItemsProvider using Context and useReducer.
- Saved items persisted in localStorage under campusmart:saved.
- /saved page that updates without a reload.
- Empty state: Nothing saved yet.
- Newsletter form using useActionState and useFormStatus.
- Category selection persisted under campusmart:category.
- Five-second Undo toast after removing a saved item; timeout is cleared on unmount.

The sample listing data is in src/lib/mock-data.ts. Replace it with your Lecture 5 data if your project already has a Listing type and dataset. Keep the fields used by the components: id, title, description, price, category, and location.
