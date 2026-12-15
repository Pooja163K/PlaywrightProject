export const users = {

    validUser : {
        email:'pooja.m@gmail.com',
        password: 'Poojaa@1'
    },

    invalidUser : [
        {
        case: 'wrong password',    
        email:'pooja.@hgmail.com',
        password:'Poojaa@2'
                },

                  {
        case: 'wrong email',            
        email:'pooja.a@gmail.com',
        password:'Poojaa@1'
                },

                      {
        case: 'wrong email and wrong password',  
        email:'pooja.a@gmail.com',
        password:'Poojaa@2'
                },

                            {
        case: 'empty email and password',  
        email:'',
        password:''
                },
                              {
        case: 'empty password',  
        email:'pooja.a@gmail.com',
        password:''
                }
]
}