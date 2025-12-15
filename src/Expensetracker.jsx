
import {useState} from 'react'
import "./Expensetracker.css"


function Expensetracker() {
    const [expense,setExpense]=useState([]);
    const [Expenseamount,setExpenseamount]=useState("")
    const [ExpenseDetails,setExpenseDetails]=useState("")
    const totalExpense = expense.reduce((total,currentTotal)=>total+Number(currentTotal.expense),0)

    function onsubmit(e){
        e.preventDefault()
        const expenseObj ={
            "expense":Expenseamount,
            "ExpenseDetails":ExpenseDetails,
            
        }
        expense.push(expenseObj)        
        setExpense(expense)
        setExpenseamount("")
        setExpenseDetails("")

    }
    function deleteExpense(expenses){
        const filterExpense =expense.filter((exp)=>exp!==expenses);
        setExpense(filterExpense)

    }
   
    return (
        <div>            
            <div className='total-expenses'>
                <h5 className='title'>Total:</h5>
                <h2>{totalExpense}</h2>

                
            <div className='form-container'>
                <form className='Expense-form' onSubmit={onsubmit}>
                    <input className='Expense-amount' type="number" placeholder="Enter your amount.."
                     value={Expenseamount} onChange={(e)=>setExpenseamount(e.target.value)} required/>
                    <textarea className="Expense-amount" placeholder='enter your expense details' 
                    onChange={(e)=>setExpenseDetails(e.target.value)} value={ExpenseDetails} required />
                    <button className="Expense_button" type="submit">Add Expense</button>

                </form>
 
            </div>
            <h4>Expense details</h4>
            <p className='title'>{expense.length===0?"No Expenses":""}</p>
            <ul className='Expense-list'>
                {expense.map((exp)=>(
                <li style={{
                    backgroundColor:exp.expense>0?"background-color: rgba(37, 235, 37, 1)": "red"
                }}>
                    <div className='expense'>
                        <span>
                            {exp.expense}
                        </span>
                    
                        <span>
                            {exp.ExpenseDetails}
                        </span>
                       


                    </div>
                     <button onClick={()=>deleteExpense(exp)}>Delete</button>


                </li>))}
            </ul>

        </div>
        </div>

    )
}

export default Expensetracker