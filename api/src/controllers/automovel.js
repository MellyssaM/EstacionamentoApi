const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const read = async (req, res) => {
    try {
        const automoveis = await prisma.automovel.findMany();
        res.json(automoveis);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar automoveis' });
    }
}

const create = async (req, res) => {
    try {
        const automovel = await prisma.automovel.create({
            data: req.body
        });
        res.status(201).json(automovel);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar automovel' });
    }
}

const update = async (req, res) => {
    const { id } = req.params;
    try {
        const automovel = await prisma.automovel.update({
            where: { id: Number(id) },
            data: req.body
        });
        res.status(202).json(automovel);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar automovel' });
    }
}

const del = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.automovel.delete({
            where: { id: Number(id) }
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar automovel' });
    }
}

module.exports = {
    read,
    create,
    update,
    del
};