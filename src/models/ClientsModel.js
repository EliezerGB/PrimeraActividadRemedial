import  {Schema , model} from 'mongoose';

const clientSchema = new Schema({
    name: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    address: { type: String },
    isVerified: { type: Boolean, default: false },
    loginAttemps: { type: Number, default: 0 },
    tomeOut: { type: Date, default: null }
    }, {
        timestamps : true
    });

export default model('Client', clientSchema);