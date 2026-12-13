export const users = {

    validUser : {
        email:'youremail@gmail.com',
        password: 'yourPassword@1'
    },

    invalidUser : [
        {
        case: 'wrong password',    
        email:'some@gmail.com',
        password:'*******'
                },

                  {
        case: 'wrong email',            
        email:'***********',
        password:'********@1'
                },

                      {
        case: 'wrong email and wrong password',  
        email:'****,
        password:'******@2'
                },

                            {
        case: 'empty email and password',  
        email:'',
        password:''
                },
                              {
        case: 'empty password',  
        email:'*******',
        password:''
                }
]
}