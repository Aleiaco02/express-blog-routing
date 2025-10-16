
import express from 'express';
import posts from '../public/immagini_e_post/posts.js';
const router = express.Router();




// index
router.get('/', function (req, res) {
    res.json(posts);
    res.send('Lista dei posts');
});
// show
router.get('/:id', function (req, res) {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);
    res.json(post);
    res.send('Dettagli dei post ' + req.params.id);
});
// store
router.post('/', function (req, res) {
    res.send('Creazione nuovo post');
});

// update
router.put('/:id', function (req, res) {
    res.send('Modifica intera del post ' + req.params.id);
});

// modify
router.patch('/:id', function (req, res) {
    res.send('Modifica parziale del post ' + req.params.id);
});

// destroy
router.delete('/:id', function (req, res) {
    res.send('Eliminazione del post ' + req.params.id);
});

export default router;