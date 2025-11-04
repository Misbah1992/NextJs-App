export default function BlogPage() {
    const posts = [
        {
            id: 1, title: "post 1"
        },
        { id: 2, title: "post 2" },
        { id: 3, title: "post 3" },
        {
            id: 4, title: "post 4"
        }
    ]
    return (
        <div><div>blog post</div>
            <div>
                {
                    posts.map((post) => (
                        <div>{post.title}</div>
                    ))
                }
            </div>
        </div>
    )
}