const express = require('express');
const Users = require('./users/model');

const server = express();

server.use(express.json());

server.get('/api/users', (req, res) => {
    Users.find()
        .then(users => {
            res.status(200).json(users);
        })
        .catch(() => {
            res.status(500).json({
                message: 'Kullanıcı bilgileri alınamadı',
            });
        });
});

server.get('/api/users/:id', (req, res) => {
    const { id } = req.params;

    Users.findById(id)
        .then(user => {
            if (user) {
                res.status(200).json(user);
            } else {
                res.status(404).json({
                    message: "Belirtilen ID'li kullanıcı bulunamadı",
                });
            }
        })
        .catch(() => {
            res.status(500).json({
                message: 'Kullanıcı bilgisi alınamadı',
            });
        });
});

server.post('/api/users', (req, res) => {
    const userData = req.body;

    if (!userData.name || !userData.bio) {
        return res.status(400).json({
            message: 'Lütfen kullanıcı için bir name ve bio sağlayın',
        });
    }

    Users.insert(userData)
        .then(newUser => {
            res.status(201).json(newUser);
        })
        .catch(() => {
            res.status(500).json({
                message: 'Veritabanına kaydedilirken bir hata oluştu',
            });
        });
});

server.delete('/api/users/:id', (req, res) => {
    const { id } = req.params;

    Users.remove(id)
        .then(deletedUser => {
            if (deletedUser) {
                res.status(200).json(deletedUser);
            } else {
                res.status(404).json({
                    message: 'Belirtilen ID li kullanıcı bulunamadı',
                });
            }
        })
        .catch(() => {
            res.status(500).json({
                message: 'Kullanıcı silinemedi',
            });
        });
});

server.put('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const changes = req.body;

    if (!changes.name || !changes.bio) {
        return res.status(400).json({
            message: 'Lütfen kullanıcı için name ve bio sağlayın',
        });
    }

    Users.update(id, changes)
        .then(updatedUser => {
            if (updatedUser) {
                res.status(200).json(updatedUser);
            } else {
                res.status(404).json({
                    message: "Belirtilen ID'li kullanıcı bulunamadı",
                });
            }
        })
        .catch(() => {
            res.status(500).json({
                message: 'Kullanıcı bilgileri güncellenemedi',
            });
        });
});

module.exports = server;