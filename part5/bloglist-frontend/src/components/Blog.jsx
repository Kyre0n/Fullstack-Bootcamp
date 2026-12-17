import Togglable from './Togglable'
const Blog = ({ blog, handleUpdateLikes, handleRemoveBlog, user }) => {
  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }
  const handleLike = () => {
    const blogObject = {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1,
      user: blog.user
    }
    handleUpdateLikes(blogObject, blog.id)
  }

  const handleRemove = () => {
    if (window.confirm('Do you really want to remove this blog?')) { handleRemoveBlog(blog.id) }
  }

  const isOwner = user && blog.user && user.username === blog.user.username

  return (

    <div style={blogStyle}>
      <div>
        {blog.title} {blog.author}
      </div>
      <Togglable buttonLabelShow='Show' buttonLabelHide='Hide'>
        <div>
          {blog.url}
        </div>
        <div>
          likes {blog.likes} <button onClick={handleLike}>like</button>
        </div>
        <div>
          {blog.user.name}
        </div>
        {isOwner && <button onClick={handleRemove}>Remove</button>}
      </Togglable>
    </div>
  )
}

export default Blog
