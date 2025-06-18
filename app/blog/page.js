// app/blog/page.js
import Link from 'next/link';

// 這是一個非同步的 Server Component
export default async function BlogPage() {
  // 從 API 獲取文章列表
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    cache: 'force-cache'
  });
  const posts = await res.json();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">我的部落格 (JS版)</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <Link
            href={`/blog/${post.id}`}
            key={post.id}
            className="block p-4 border rounded-lg hover:bg-gray-100 transition"
          >
            <h2 className="text-xl font-semibold truncate">{post.title}</h2>
          </Link>
        ))}
      </div>
    </main>
  );
}