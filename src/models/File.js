import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
    },
    storagePath: {
        type: String,
        required: true,
    }
});

export default mongoose.model("File", fileSchema);
