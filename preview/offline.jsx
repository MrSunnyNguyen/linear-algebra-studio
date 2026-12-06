import React from 'react';
import ReactDOM from 'react-dom';
import App from '../frontend/src/App.jsx';
import { createModel } from '../frontend/src/model.js';

// Compatibility entry for the local-only offline demo. Production uses React hooks in main.jsx.
const model = createModel();
class Preview extends React.Component {
  constructor(props) {
    super(props);
    this.state = model.get();
  }
  componentDidMount() {
    document.documentElement.lang = model.get().lang;
    this.unsubscribe = model.subscribe(state => this.setState(state));
    model.run();
  }
  componentWillUnmount() { this.unsubscribe(); }
  render() { return <App state={this.state} model={model}/>; }
}
ReactDOM.render(<Preview/>, document.getElementById('root'));
