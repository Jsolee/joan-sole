import Link from "next/link";
import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav home={false} />
      <main className="lost dark">
        <div>
          <h1>Ja ha entrat</h1>
          <p>This pass isn’t valid, or it has already been used. The page you were looking for doesn’t exist.</p>
          <Link className="go" href="/" style={{ background: "#dcff4f", color: "#121212" }}>
            Back to the door
          </Link>
        </div>
      </main>
    </>
  );
}
