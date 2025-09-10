import React from 'react';
import Preloader from '../components/Preloader.js';
import MovieList from '../components/MovieList.js';
import Search from '../components/Search.js';
import './Main.css';

class Main extends React.Component 
{
    state = {movies: [], loading: false, type: "all"}
    componentDidMount()
    {
        fetch('https://www.omdbapi.com/?apikey=7035c60c&s=guardians')
        //fetch('http://www.omdbapi.com/?i=tt3896198&apikey=20ed00f4')
        .then(response => response.json())
        .then(data => this.setState({movies: data.Search}))
    }
    searchMovie = (str, type = 'all') =>
    {
        this.setState({loading:true})
        fetch(`https://omdbapi.com/?apikey=94dbc433&s=${str.trim()}${type !== 'all' ? `&type=${type}` : ''}`)
        .then(response => response.json())
        .then
        (
            data => 
            {
                if(data.Response === "True")this.setState({movies: data.Search, loading:false});
                else this.setState({movies:[], loading:false});
            }
        )
    }
    render() 
    {
        return (
            <div className='main'>
                <div className='wrap'>
                    <Search searchMovie={this.searchMovie}/>
                    {
                        !this.state.loading &&
                            (this.state.movies.length ? <MovieList movies={this.state.movies}/> : <Preloader />)
                    }
                </div>
            </div>
        )
    }
}

export default Main;