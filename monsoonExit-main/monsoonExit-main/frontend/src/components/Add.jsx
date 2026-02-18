import { Box, Button, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    img_url: "",
    category: "",
  });

  useEffect(() => {
    if (location.state && location.state.val) {
      setInputs({
        title: location.state.val.title,
        content: location.state.val.content,
        img_url: location.state.val.img_url,
        category: location.state.val.category,
      });
    }
  }, [location.state]);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const addData = () => {
    if (location.state && location.state.val) {
      axios
        .put(`http://localhost:3001/edit/${location.state.val._id}`, inputs)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      axios
        .post("http://localhost:3001/add", inputs)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  return (
    <div>
      <div>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "90vh",
          }}
        >
          <Box
            component="form"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: "600px",
            }}
          >
            <TextField
              variant="outlined"
              placeholder="Title"
              onChange={inputHandler}
              name="title"
              value={inputs.title}
              fullWidth
              sx={{ backgroundColor: "white", borderRadius: 1 }}
            />
            <TextField
              variant="outlined"
              placeholder="Category"
              onChange={inputHandler}
              name="category"
              value={inputs.category}
              fullWidth
              sx={{ backgroundColor: "white", borderRadius: 1 }}
            />
            <TextField
              variant="outlined"
              placeholder="content"
              onChange={inputHandler}
              name="content"
              value={inputs.content}
              multiline
              rows={4}
              sx={{ backgroundColor: "white", borderRadius: 1 }}
            />
            <TextField
              variant="outlined"
              placeholder="image url"
              onChange={inputHandler}
              name="img_url"
              value={inputs.img_url}
              sx={{ backgroundColor: "white", borderRadius: 1 }}
            />

            <Button variant="contained" color="secondary" onClick={addData}>
              {location.state && location.state.val ? "Update" : "Submit"}
            </Button>
          </Box>
        </Box>
      </div>
    </div>
  );
};

export default Add;