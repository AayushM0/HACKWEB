# Team photos

To add a photo to a locker on the Our Team page:

1. Use a square or 4:5 portrait photo, at least 600px wide, as JPG or WebP, under 200 KB.
2. Save it in this folder, for example `public/team/mitul-rishi.jpg`.
3. In `src/data/hackathonData.ts`, add the `photo` field to that person in `TEAM`:

   ```ts
   photo: '/team/mitul-rishi.jpg',
   ```

The photo is cropped to 4:5 around its centre. Without a `photo`, the locker shows the jersey with the person's initials.
