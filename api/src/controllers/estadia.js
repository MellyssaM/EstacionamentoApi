const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const read = async (req, res) => {
    try {
        const estadias = await prisma.estadia.findMany();
        res.json(estadias);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar estadias' });
    }
}

const create = async (req, res) => {
    try {
        const estadia = await prisma.estadia.create({
            data: req.body
        });
        res.status(201).json(estadia);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar estadia' });
    }
}

const update = async (req, res) => {
    const { id } = req.params;
    try {
        const estadia = await prisma.estadia.update({
            where: { id: Number(id) },
            data: req.body
        });
        res.status(202).json(estadia);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar estadia' });
    }
}

const del = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.estadia.delete({
            where: { id: Number(id) }
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar estadia' });
    }
}

module.exports = {
    read,
    create,
    update,
    del
};