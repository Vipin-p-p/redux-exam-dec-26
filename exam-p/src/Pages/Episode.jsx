
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Swal from "sweetalert2";

import Header from "../components/Header";

import { getAllEpisodes, addEpisode, deleteEpisode, updateEpisode } from "../redux/slices/episodeslice";

function Episode() {
    const dispatch = useDispatch();
    const { loading, allEpisodes, error } = useSelector(
        state => state.episodeReducer)
    // Form states
    const [show, setShow] = useState(false);
    const [editId, setEditId] = useState(null);
    const [episodeData, setEpisodeData] = useState({
        title: "",
        description: "",
        season: "",
        episode: ""
    });

    // Fetch API on page load
    useEffect(() => {
        dispatch(getAllEpisodes());
    }, [dispatch]);

    // Open add form
    const handleAdd = () => {
        setEditId(null);
        setEpisodeData({
            title: "",
            description: "",
            season: "",
            episode: ""
        });

        setShow(true);
    };

    // Open edit form
    const handleEdit = (episode) => {
        setEditId(episode.id);
        setEpisodeData({
            title: episode.title,
            description: episode.description,
            season: episode.season,
            episode: episode.episode
        });
        setShow(true);
    };
    // Input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEpisodeData({
            ...episodeData,
            [name]: value
        });
    };

    // Add / Update episode
    const handleSubmit = (e) => {
        e.preventDefault();
        const newEpisode = {
            id: editId !== null ? editId : Date.now(),
            title: episodeData.title.trim(),
            description: episodeData.description.trim(),
            season: Number(episodeData.season),
            episode: Number(episodeData.episode)
        };
        if (!newEpisode.title || !newEpisode.description ||
            !episodeData.season || !episodeData.episode ||
            newEpisode.season < 1 || newEpisode.episode < 1) {
            Swal.fire("Error", "Please enter valid episode details", "error");
            return;
        }

        if (editId !== null) {
            dispatch(updateEpisode(newEpisode));
            Swal.fire("Updated!", "Episode updated successfully", "success");
        } else {
            dispatch(addEpisode(newEpisode));
            Swal.fire("Added!", "New episode added successfully", "success");
        }
        setShow(false);
    };
    // Delete episode
    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This episode will be deleted!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(deleteEpisode(id));
                Swal.fire(
                    "Deleted!",
                    "Episode removed successfully",
                    "success"
                );
            }
        });
    };

    return (
        <>

            <Header />
            <div className="container-fluid episode-bg">
                <div className="container py-5">
                    <div className="text-center mb-5">
                        <h1 className="fw-bold text-white">
                            FUTURAMA EPISODES
                        </h1>
                        <p className="text-white">
                            Explore and manage your favourite episodes
                        </p>
                        <Button
                            variant="warning"
                            onClick={handleAdd}>
                            <i className="fa-solid fa-plus me-2"></i>Add New Episode
                        </Button>

                    </div>
                    {/* Loading */}
                    {loading && (
                        <h3 className="text-center text-white">
                            Loading episodes...
                        </h3>
                    )}
                    {/* Error */}
                    {!loading && error && (
                        <div className="alert alert-danger text-center">
                            {error}
                            <Button
                                variant="danger"
                                className="ms-3"
                                onClick={() => dispatch(getAllEpisodes())}>Retry </Button>
                        </div>
                    )}

                    {/* Episode cards */}
                    {!loading && !error && (

                        <div className="row g-4">
                            {allEpisodes.length > 0 ? (
                                allEpisodes.map((item) => (
                                    <div
                                        className="col-12 col-sm-6 col-lg-4"
                                        key={item.id}
                                    >

                                        <Card className="h-100 shadow episode-card">

                                            <Card.Body>

                                                <div className="d-flex justify-content-between">

                                                    <span className="badge bg-dark">
                                                        Season {item.season}
                                                    </span>

                                                    <span className="badge bg-warning text-dark">
                                                        Episode {item.episode}
                                                    </span>

                                                </div>

                                                <Card.Title className="mt-3 fw-bold">
                                                    {item.title}
                                                </Card.Title>

                                                <Card.Text className="episode-description">
                                                    {item.description}
                                                </Card.Text>

                                                <div className="d-flex gap-2 mt-3">

                                                    <Button
                                                        variant="primary"
                                                        onClick={() => handleEdit(item)}
                                                    >
                                                        <i className="fa-solid fa-pen me-1"></i>
                                                        Edit
                                                    </Button>

                                                    <Button
                                                        variant="danger"
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        <i className="fa-solid fa-trash me-1"></i>
                                                        Delete
                                                    </Button>

                                                </div>

                                            </Card.Body>

                                        </Card>

                                    </div>

                                ))

                            ) : (

                                <div className="text-center text-white fs-4">
                                    No Episodes Found
                                </div>

                            )}

                        </div>

                    )}
                </div>
            </div>

            {/* Add / Edit Modal */}
            <Modal
                show={show}
                onHide={() => setShow(false)}
                centered >

                <Modal.Header closeButton>

                    <Modal.Title>
                        {editId !== null ? "Edit Episode" : "Add New Episode"}
                    </Modal.Title>

                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Episode Title</Form.Label>
                            <Form.Control
                                type="text"
                                name="title"
                                value={episodeData.title}
                                onChange={handleChange}
                                placeholder="Enter episode title"
                                required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={4}
                                name="description"
                                value={episodeData.description}
                                onChange={handleChange}
                                placeholder="Enter description"
                                required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Season Number</Form.Label>
                            <Form.Control
                                type="number"
                                min="1"
                                name="season"
                                value={episodeData.season}
                                onChange={handleChange}
                                required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Episode Number</Form.Label>
                            <Form.Control
                                type="number"
                                min="1"
                                name="episode"
                                value={episodeData.episode}
                                onChange={handleChange}
                                required />
                        </Form.Group>
                        <div className="d-flex justify-content-end gap-2">
                            <Button
                                variant="secondary"
                                type="button"
                                onClick={() => setShow(false)}>
                                Cancel
                            </Button>
                            <Button variant="success" type="submit">
                                {editId !== null ? "Update Episode" : "Add Episode"}
                            </Button>
                        </div>
                    </Form>
                                    </Modal.Body>
 </Modal>
        </>
    );
}

export default Episode;