export default function UserRole({ role }){
    let content = ''; 
    if(role === 'Administrator'){
        content = 'Admin' ;
    }else if (role === 'staff'){
        content ='staff';
    }else if (role ==='Customer'){
        content = 'CUSTOMER';
    }else {
        content ='Guest';
    }

    return(
        
       <span className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-800">
        {content}
        </span>
    )
    
}