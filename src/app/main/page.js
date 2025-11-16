import requireAuth from "@/utils/requireAuth";

export default async function MainPage() {
  const session = await requireAuth();

  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });

  const posts = await res.json();

  return (
    <main>
      <h1>Protected Main Page</h1>
      <p>Welcome, {session.user?.name}</p>

      <ul>
        {posts.slice(0, 5).map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </main>
  );
}
