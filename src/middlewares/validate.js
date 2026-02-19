export function validate(schema) {
  return (req,res,next)=>{
    const toValidate = ['params','query','body'].reduce((acc,k)=>{
      if (schema[k]) acc[k] = req[k];
      return acc;
    }, {});
    const { error, value } = schema.validate(toValidate, { abortEarly:false, allowUnknown:false });
    if (error){
      return res.status(400).json({ error: 'ValidationError', details: error.details.map(d=>d.message) });
    }
    Object.assign(req, value);
    next();
  };
}
