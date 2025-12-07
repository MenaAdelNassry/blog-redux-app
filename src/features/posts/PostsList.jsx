import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, getPostsError, getPostsStatus, selectAllPosts } from './postsSlice';
import { useEffect, useRef } from "react";
import PostExcerpt from "./PostExcerpt";

const PostsList = () => {
    const effectRan = useRef(false);

    const dispatch = useDispatch();

    const posts = useSelector(selectAllPosts);
    const postsStatus = useSelector(getPostsStatus);
    const error = useSelector(getPostsError);

    useEffect(() => {
        if (effectRan.current === true) {
            return; 
        }
        
        if(postsStatus === "idle") {
            dispatch(fetchPosts());
        }

        return () => {
            effectRan.current = true; 
        };
    }, [postsStatus, dispatch]);
    

    let content = "";
    if(postsStatus === "loading") {
        content = <p>"Loading..."</p>;
    } else if(postsStatus === "succeeded") {
        const orderedPosts = posts.slice().sort((a, b) => b.date.localeCompare(a.date));
        content = orderedPosts.map((post) => <PostExcerpt key={post.id} post={post} />)
    } else if (postsStatus === 'failed') {
        content = <p>{error}</p>;
    }

  return (
    <section>
        <h2>Posts</h2>
        {content}
    </section>
  )
}

export default PostsList