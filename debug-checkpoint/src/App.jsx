import { Component } from "react";

class Profile extends Component {
  render() {
    return (
      <div className="p-4 border rounded-lg shadow-md w-64 mx-auto mt-6">
        <h2 className="text-xl font-bold">{this.props.name}</h2>
        <p className="text-gray-600">{this.props.job}</p>
      </div>
    );
  }
}

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="text-center mt-6">
        <p className="text-lg font-semibold">Count: {this.state.count}</p>
        <button
          onClick={this.increment}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-2"
        >
          Increment
        </button>
      </div>
    );
  }
}

class App extends Component {
  render() {
    return (
      <div className="App">
        <Profile name="Sarah Connor" job="Soldier" />
        <Counter />
      </div>
    );
  }
}

export default App;
