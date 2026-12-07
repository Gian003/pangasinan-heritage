/**
 * PAGE: 404 – shown for any URL that doesn't exist.
 * In a static export this becomes out/404.html, which GitHub Pages serves
 * automatically for missing pages. Giving visitors a way back home avoids
 * a dead end.
 */
import Typography from "@/components/atoms/Typography";
import Button from "@/components/atoms/Button";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6"
    >
      <Typography variant="h1" className="mb-3">
        Page not found
      </Typography>
      <Typography variant="body" className="mb-8">
        Sorry, we couldn&apos;t find that page. It may have been moved or
        the link may be incorrect.
      </Typography>
      <Button href="/">Back to home</Button>
    </main>
  );
}
