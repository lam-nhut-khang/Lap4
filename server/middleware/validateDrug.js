// middleware/validateDrug.js
module.exports = function validateDrug(req, res, next) {
  const { name, dosage, card, pack, perDay } = req.body;

  // a. Name phải dài hơn 5 ký tự
  if (!name || name.trim().length <= 5) {
    return res
      .status(400)
      .send({ message: "Name must be longer than 5 characters." });
  }

  // b. Dosage đúng định dạng: XX-morning,XX-afternoon,XX-night
  const dosageRegex = /^\d+-morning,\d+-afternoon,\d+-night$/;
  if (!dosage || !dosageRegex.test(dosage.trim())) {
    return res.status(400).send({
      message:
        "Dosage must be in format: XX-morning,XX-afternoon,XX-night (X = digit).",
    });
  }

  // c. Card > 1000
  const cardNum = Number(card);
  if (isNaN(cardNum) || cardNum <= 1000) {
    return res
      .status(400)
      .send({ message: "Card must be a number greater than 1000." });
  }

  // d. Pack > 0
  const packNum = Number(pack);
  if (isNaN(packNum) || packNum <= 0) {
    return res
      .status(400)
      .send({ message: "Pack must be a number greater than 0." });
  }

  // e. PerDay > 0 và < 90
  const perDayNum = Number(perDay);
  if (isNaN(perDayNum) || perDayNum <= 0 || perDayNum >= 90) {
    return res.status(400).send({ message: "PerDay must be > 0 and < 90." });
  }

  // Nếu tất cả điều kiện hợp lệ thì tiếp tục
  next();
};
