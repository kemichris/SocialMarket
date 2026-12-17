import ApiError from "../utils/apiError.utils.js";

// export const validate = (schema) => {
//     return (req, res, next) => {
//         const result = schema.safeParse(req.body);

//         if (!result.success) {
//             const errors = {};

//             for (const issue of result.error.issues) {
//                 const field = issue.path.length > 0
//                     ? issue.path.join('.')
//                     : '_errors';

//                 if (!errors[field]) {
//                     errors[field] = [];
//                 }

//                 errors[field].push(issue.message);
//             }

//             return next(
//                 new ApiError(
//                     400,
//                     'Validation failed.',
//                     errors
//                 )
//             );
//         }

//         req.validatedData = result.data;

//         next();
//     };
// };




export const validate = (schema, source = 'body') => {
    return (req, res, next) => {
        const result = schema.safeParse(req[source]);

        if (!result.success) {
            const errors = {};
            console.log('Validation issues:', result.error.issues);

            for (const issue of result.error.issues) {
                const field = issue.path.length > 0
                    ? issue.path.join('.')
                    : '_errors';

                if (!errors[field]) {
                    errors[field] = [];
                }

                errors[field].push(issue.message);
            }

            return next(
                new ApiError(400, 'Validation failed.', errors)
            );
        }

        req.validatedData = result.data;

        next();
    };
};