import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardMedia, CardContent, Typography, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const [blogs, setBlogs] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get("http://localhost:3001/get")
            .then((res) => setBlogs(res.data))
            .catch((err) => console.log(err));
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3001/remove/${id}`);
            setBlogs(blogs.filter((blog) => blog._id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    const updateBlog = (val) => {
        navigate("/add", { state: { val } });
    };

    return (
        <Grid container spacing={3} justifyContent="center" sx={{ padding: 4 }}>
            {blogs.map((blog) => (
                <Grid item xs={12} sm={6} md={4} key={blog._id}>
                    <Card sx={{ maxWidth: 345, borderRadius: 3, boxShadow: 5 }}>
                        <CardMedia
                            component="img"
                            height="200"
                            image={blog.img_url}
                            alt={blog.title}
                        />
                        <CardContent>
                            <Typography variant="body2" color="text.secondary">
                                {blog.category}
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                {blog.title}
                            </Typography>
                            <Button
                                variant="contained"
                                color="secondary"
                                sx={{ marginRight: 1, marginTop: 2 }}
                                onClick={() => handleDelete(blog._id)}
                            >
                                DELETE
                            </Button>
                            <Button
                                variant="contained"
                                color="secondary"
                                sx={{ marginTop: 2 }}
                                onClick={() => updateBlog(blog)}
                            >
                                UPDATE
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

export default Home;