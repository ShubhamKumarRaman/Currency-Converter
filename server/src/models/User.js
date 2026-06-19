const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        preferredBaseCurrency: {
            type: String,
            default: "USD",
        },
        notificationEnabled: {
            type: Boolean,
            default: true,
        }
    }, { timestamps: true }
);

userSchema.pre("save", async function (next) {
    if (!this.isModified("password"))
        return next();

    const salt = await bcrypt.getSalt(10);

    this.password = await bcrypt.hash(
        this.password,
        salt
    );

    next();
});

userSchema.methods.comparePassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model(
    "User", userSchema
)