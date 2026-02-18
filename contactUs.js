const contact = require('../models/contact');

exports.save_contact = (req, res, next) => {
    const { firstName, lastName, email, phone, subject, message } = req.body;
    
    const newContact = new contact(firstName, lastName, email, phone, subject, message);
    
    newContact.save()
        .then(() => {
            return res.redirect('/?msg=' + encodeURIComponent('פנייתך התקבלה בהצלחה! נחזור אליך בהקדם.'));
        })
        .catch(err => {
            console.log("Error saving contact:", err);
            return res.redirect('/contact_us?msg=' + encodeURIComponent('חלה שגיאה, נסי שוב.'));
        });
};