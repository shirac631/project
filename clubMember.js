const club = require('../models/club');

exports.save_club = (req, res, next) => {
    const { 
        firstName, 
        lastName, 
        ID, 
        email, 
        phone, 
        birthday, 
        preference, 
        gender, 
        password, 
        confirmPassword, 
        newsletter, 
        terms 
    } = req.body;

    // יצירת מופע חדש של חבר מועדון
    const newClubMember = new club(
        firstName, 
        lastName, 
        ID, 
        email, 
        phone, 
        birthday, 
        preference, 
        gender, 
        password, 
        confirmPassword, 
        newsletter === '1', 
        terms === '1'
    ); 

    newClubMember.save()
        .then(() => {
            // הצלחה - שולח לדף הבית
            return res.redirect('/?msg=' + encodeURIComponent('ברוכים הבאים למועדון! ההרשמה בוצעה בהצלחה.'));
        })
        .catch(err => {
            console.log(err);
            // כישלון - נשאר בדף המועדון
            return res.redirect('/club?msg=' + encodeURIComponent('ההרשמה למועדון נכשלה, וודאו שהפרטים תקינים.'));
        });
}; 