import { StyleSheet, Dimensions } from 'react-native';
const { height, width } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8E8E8',
  },
  scrollContent: {
    flexGrow: 1,
  },

  topSection: {
    backgroundColor: '#CCCCCC',
    height: "35%",
    alignItems: 'center',
    justifyContent : 'space-around'
  },

  bottomSection: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 20,
  },

  // Input Groups
  inputGroup: {
    marginBottom: 20,
    width: '100%'
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {

    borderColor: '#E0E0E0',
    borderRadius: 4,
    paddingHorizontal: 16,

    fontSize: 15,
    backgroundColor: '#FFF',
    color: '#000',
    elevation: 4,

  },

  passwordInput: {
    width: '80%',
    fontSize: 15,
    color: '#000',

  },

  eyeIcon: {
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    width: '20%'
  },

  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },


  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
    marginBottom: 20,
    width: width * 0.8,
    marginLeft: width * 0.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    //   backgroundColor: 'blue'
  },
  loginText: {
    fontSize: width * 0.07,
    marginLeft: width * 0.1,
    marginVertical: height * 0.05,
    color: 'black',
  },
  emailIcon: {
    height: height * 0.03,
    width: width * 0.05,
  },
  emailInput: {
    width: width * 0.9,
    fontSize: width * 0.04,
    color: 'black',
    paddingBottom: 5,
    marginLeft: width * 0.04,
  },
  forgotBox: {
    alignItems: 'flex-end',
    // marginTop: height * 0.001,
  },
  forgotText: {
    color: '#828282',
    fontWeight: '400',
    fontSize: 14,
    // marginRight: width * 0.1,
  },
  loginBox: {
    width: width * 0.85,
    justifyContent: 'center',
    backgroundColor: '#3b5998',
    alignSelf: 'center',
    borderRadius: 15,
    height: height * 0.07,
    marginTop: width * 0.12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  login: {
    color: 'white',
    textAlign: 'center',
    width: width * 0.2,
  },
  signupText: {
    color: 'black',
    // alignSelf: 'center',


  },
  signUpBox: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: height * 0.03,
  },
  signup: {
    color: 'blue',
    // alignSelf: 'center',

    width: width * 0.2,
    marginLeft: width * 0.02
    // backgroundColor: 'blue',
  },
});
