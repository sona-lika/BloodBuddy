const mongoose = require('mongoose');

const bloodDonationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false // Optional because some donors might skip registration
    },
    personalInfo: {
        fullName: {
            type: String,
            required: true,
            trim: true
        },
        age: {
            type: Number,
            required: true,
            min: 18,
            max: 65
        },
        gender: {
            type: String,
            required: true,
            enum: ['male', 'female', 'other']
        }
    },
    bloodInfo: {
        bloodGroup: {
            type: String,
            required: true,
            enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
        },
        lastDonationDate: {
            type: Date,
            required: false
        },
        eligibleToDonateSince: {
            type: Date,
            default: function() {
                if (this.lastDonationDate) {
                    // Add 3 months to last donation date
                    return new Date(this.lastDonationDate.getTime() + (90 * 24 * 60 * 60 * 1000));
                }
                return new Date();
            }
        }
    },
    contactDetails: {
        phone: {
            type: String,
            required: true,
            trim: true
        },
        city: {
            type: String,
            required: true,
            trim: true
        },
        address: {
            type: String,
            required: true,
            trim: true
        }
    },
    healthDeclaration: {
        isHealthy: {
            type: Boolean,
            required: true
        },
        hasConsented: {
            type: Boolean,
            required: true
        }
    },
    status: {
        type: String,
        enum: ['available', 'unavailable', 'pending'],
        default: 'available'
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            default: [0, 0]
        }
    }
}, {
    timestamps: true
});

// Index for geospatial queries
bloodDonationSchema.index({ location: '2dsphere' });

// Index for searching donors by blood group and status
bloodDonationSchema.index({ 'bloodInfo.bloodGroup': 1, status: 1 });

module.exports = mongoose.model('BloodDonation', bloodDonationSchema);
