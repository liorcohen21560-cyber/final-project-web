const Location = require('../models/Location');

exports.getLocations = async (req, res) => {
    try {
        const locations = await Location.find({});
        res.status(200).json({ success: true, data: locations });
    } catch (error) {
        res.status(500).json({ success: false, message: "שגיאה בשליפת מיקומים" });
    }
};

exports.addLocation = async (req, res) => {
    try {
        const { name, lat, lng } = req.body;
        // ROTEM11: בדיקת תקינות מינימלית להוספת מיקום. דורש שם וקואורדינטות מספריות, כדי למנוע שמירת מיקום שבור במונגו.
        if (!name || !Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) {
            return res.status(400).json({ success: false, message: "נתוני מיקום לא תקינים" });
        }

        const newLocation = new Location({ 
            name, 
            lat: Number(lat), 
            lng: Number(lng), 
            addedBy: req.session ? req.session.username : 'unknown' 
        });
        await newLocation.save();
        res.status(201).json({ success: true, data: newLocation });
    } catch (error) {
        res.status(500).json({ success: false, message: "שגיאה ביצירת מיקום" });
    }
};

exports.updateLocation = async (req, res) => {
    try {
        const { id } = req.params;
        const { newName } = req.body;
        // ROTEM12: בדיקת שם חדש לפני עדכון מיקום, כדי שלא יהיה אפשר לשמור שם ריק דרך ה-API.
        if (!newName || !newName.trim()) {
            return res.status(400).json({ success: false, message: "שם מיקום חסר" });
        }

        await Location.findByIdAndUpdate(id, { name: newName });
        res.status(200).json({ success: true, message: "המיקום עודכן בהצלחה" });
    } catch (error) {
        res.status(500).json({ success: false, message: "שגיאה בעדכון מיקום" });
    }
};

exports.deleteLocation = async (req, res) => {
    try {
        const { id } = req.params;
        await Location.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "המיקום נמחק" });
    } catch (error) {
        res.status(500).json({ success: false, message: "שגיאה במחיקת מיקום" });
    }
};