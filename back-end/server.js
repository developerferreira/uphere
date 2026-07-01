import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import File from "./models/File.js";
import dotenv from "dotenv";
import multer from "multer";
import { createClient } from "@supabase/supabase-js";

console.log("arquivo server.js carregado com sucesso.");
dotenv.config();
console.log(process.env.URI)

const app = express();
app.use(express.json());
app.use(cors());

const supabaseAdmin = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVCEROLE_KEY,
);

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        console.log("startando servidor.")
        await mongoose.connect(process.env.URI);
        console.log("Conectado ao MongoDB com sucesso.");

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("Erro ao conectar ao MongoDB:", err);
        process.exit(1);
    }
}

function checkToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Acesso negado." });
    }

    try {
        const secret = process.env.SECRET;

        const decoded = jwt.verify(token, secret);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(400).json({ message: "Token inválido." });
    }
}

app.post("/registrar", async (req, res) => {
    const { username, displayName, email, password } = req.body;

    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
        return res
            .status(400)
            .json({ message: "Esse usuário ou email já existe." });
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({
        username,
        displayName,
        email,
        password: hashedPassword,
    });
    return res.status(200).json({ message: "Usuário registrado com sucesso." });
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    if (!user) {
        return res.status(400).json({ message: "Usuário não encontrado." });
    }

    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
        return res.status(400).json({ message: "Senha incorreta." });
    }

    try {
        const secret = process.env.SECRET;
        const token = jwt.sign(
            {
                id: user._id,
                username: user.username,
                displayName: user.displayName,
                email: user.email,
            },
            secret,
            { expiresIn: "1h" },
        );

        return res.status(200).json({
            message: "Login realizado com sucesso.",
            token,
            user: {
                id: user._id,
                username: user.username,
                displayName: user.displayName,
                email: user.email,
            },
        });
    } catch (err) {
        res.status(500).json({
            message: "Ocorreu um erro, tente novamente mais tarde.",
        });
        console.error("Erro ao gerar token:", err);
    }
});

app.get("/home", checkToken, async (req, res) => {
    const users = await User.find();
    return res.json(users.find((user) => user.username));
});

app.post("/upload", checkToken, upload.array("files"), async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).send({
                error: "Selecione pelo menos um arquivo para enviar!",
            });
        }

        for (const arquivos of req.files) {
            const fileName = `${Date.now()}-${arquivos.originalname}`;

            const { data, error } = await supabaseAdmin.storage
                .from("files")
                .upload(fileName, arquivos.buffer, {
                    contentType: arquivos.mimetype,
                    cacheControl: "3600",
                    upsert: false,
                });

            if (error) {
                throw error;
            }

            await File.create({ userId: req.user.id, storagePath: fileName });
        }

        res.status(200).send({ msg: "Arquivos enviados com sucesso!" });
    } catch (error) {
        console.error("Erro ao fazer upload dos arquivos:", error);
        return res
            .status(500)
            .send({ error: "Ocorreu um erro ao tentar enviar os arquivos." });
    }
});

app.get("/files", checkToken, async (req, res) => {
    const files = await File.find({ userId: req.user.id });

    const filesUrl = await Promise.all(
        files.map(async (file) => {
            const { data, error } = await supabaseAdmin.storage
                .from("files")
                .createSignedUrl(file.storagePath, 60 * 60);

            if (error) {
                throw error;
            }

            return {
                id: file._id,
                url: data.signedUrl,
            };
        }),
    );

    res.json(filesUrl);
});

app.delete("/delete-file/:id", checkToken, async (req, res) => {
    const { id } = req.params;
    const file = await File.findById(id);
    const filePath = file.storagePath

    const { data, error } = await supabaseAdmin.storage.from("files").remove([filePath]);
    await File.findOneAndDelete({ storagePath: filePath });

    if (error) {
        throw error;
    }
    
    return res.status(200).json({ message: "Arquivo deletado com sucesso." });
});

app.get("/me", checkToken, async (req, res) => {
    const user = await User.findById(req.user.id).select("-password");

    return res.json(user);
});

app.delete("/delete-account", checkToken, async (req, res) => {
    const files = await File.find({ userId: req.user.id });
    const storagePath = files.map(file => file.storagePath)

    if (storagePath.length > 0) {
        const { error } = await supabaseAdmin.storage.from("files").remove(storagePath);

        if (error) {
            throw error;
        }
    }

    await File.deleteMany({ userId: req.user.id });
    await User.findByIdAndDelete(req.user.id);
    return res.status(200).json({ message: "Conta excluída com sucesso." });
});

startServer();
