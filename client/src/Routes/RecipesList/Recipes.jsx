import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { getDiets } from '../../Redux/action'
import Filters from '../../components/Filters/filters'
import Cards from '../../components/Cards/cards'
import './Recipes.css'

export default function Recipes() {
const allRecipes = useSelector((state) => state.allRecipes);
const dispatch = useDispatch()

useEffect(()=>{
    dispatch(getDiets())
},[])

    
    return(
        <div className='page'>
            <Filters/> 
            <Cards key={Cards} allRecipes={allRecipes}/>
        </div>
    );
};
